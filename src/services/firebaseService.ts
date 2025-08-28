import { 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  where, 
  orderBy, 
  Timestamp,
  doc,
  updateDoc
} from 'firebase/firestore';
import { 
  ref, 
  uploadBytes, 
  getDownloadURL, 
  deleteObject 
} from 'firebase/storage';
import { db, storage } from '../contexts/FirebaseContext';
import { ChecklistSubmission, AccidentReport } from '../types';

// Checklist Operations
export const saveChecklist = async (checklist: ChecklistSubmission): Promise<string> => {
  try {
    const docRef = await addDoc(collection(db, 'checklists'), {
      ...checklist,
      timestamp: Timestamp.fromDate(checklist.timestamp),
      createdAt: Timestamp.now()
    });
    return docRef.id;
  } catch (error) {
    console.error('Error saving checklist:', error);
    throw error;
  }
};

export const getChecklists = async (): Promise<ChecklistSubmission[]> => {
  try {
    const q = query(
      collection(db, 'checklists'),
      orderBy('timestamp', 'desc')
    );
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => ({
      ...doc.data(),
      id: doc.id,
      timestamp: doc.data().timestamp.toDate()
    })) as ChecklistSubmission[];
  } catch (error) {
    console.error('Error getting checklists:', error);
    throw error;
  }
};

export const getChecklistsByDriver = async (driverName: string): Promise<ChecklistSubmission[]> => {
  try {
    const q = query(
      collection(db, 'checklists'),
      where('driverName', '==', driverName),
      orderBy('timestamp', 'desc')
    );
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => ({
      ...doc.data(),
      id: doc.id,
      timestamp: doc.data().timestamp.toDate()
    })) as ChecklistSubmission[];
  } catch (error) {
    console.error('Error getting checklists by driver:', error);
    throw error;
  }
};

export const getChecklistsByDateRange = async (startDate: Date, endDate: Date): Promise<ChecklistSubmission[]> => {
  try {
    const q = query(
      collection(db, 'checklists'),
      where('timestamp', '>=', Timestamp.fromDate(startDate)),
      where('timestamp', '<=', Timestamp.fromDate(endDate)),
      orderBy('timestamp', 'desc')
    );
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => ({
      ...doc.data(),
      id: doc.id,
      timestamp: doc.data().timestamp.toDate()
    })) as ChecklistSubmission[];
  } catch (error) {
    console.error('Error getting checklists by date range:', error);
    throw error;
  }
};

// Accident Report Operations
export const saveAccidentReport = async (accident: AccidentReport): Promise<string> => {
  try {
    const docRef = await addDoc(collection(db, 'accidents'), {
      ...accident,
      timestamp: Timestamp.fromDate(accident.timestamp),
      createdAt: Timestamp.now()
    });
    return docRef.id;
  } catch (error) {
    console.error('Error saving accident report:', error);
    throw error;
  }
};

export const getAccidentReports = async (): Promise<AccidentReport[]> => {
  try {
    const q = query(
      collection(db, 'accidents'),
      orderBy('timestamp', 'desc')
    );
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => ({
      ...doc.data(),
      id: doc.id,
      timestamp: doc.data().timestamp.toDate()
    })) as AccidentReport[];
  } catch (error) {
    console.error('Error getting accident reports:', error);
    throw error;
  }
};

export const getAccidentReportsByDriver = async (driverName: string): Promise<AccidentReport[]> => {
  try {
    const q = query(
      collection(db, 'accidents'),
      where('driverName', '==', driverName),
      orderBy('timestamp', 'desc')
    );
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => ({
      ...doc.data(),
      id: doc.id,
      timestamp: doc.data().timestamp.toDate()
    })) as AccidentReport[];
  } catch (error) {
    console.error('Error getting accident reports by driver:', error);
    throw error;
  }
};

// Photo Upload Operations
export const uploadPhoto = async (file: File, accidentId: string): Promise<string> => {
  try {
    const fileName = `${accidentId}_${Date.now()}_${file.name}`;
    const storageRef = ref(storage, `accident-photos/${fileName}`);
    
    const snapshot = await uploadBytes(storageRef, file);
    const downloadURL = await getDownloadURL(snapshot.ref);
    
    return downloadURL;
  } catch (error) {
    console.error('Error uploading photo:', error);
    throw error;
  }
};

export const uploadMultiplePhotos = async (files: File[], accidentId: string): Promise<string[]> => {
  try {
    const uploadPromises = files.map(file => uploadPhoto(file, accidentId));
    return await Promise.all(uploadPromises);
  } catch (error) {
    console.error('Error uploading multiple photos:', error);
    throw error;
  }
};

export const deletePhoto = async (photoURL: string): Promise<void> => {
  try {
    const photoRef = ref(storage, photoURL);
    await deleteObject(photoRef);
  } catch (error) {
    console.error('Error deleting photo:', error);
    throw error;
  }
};

// Offline Sync Operations
export const syncOfflineData = async (): Promise<void> => {
  try {
    // Sync offline checklists
    const offlineChecklists = JSON.parse(localStorage.getItem('offlineChecklists') || '[]');
    if (offlineChecklists.length > 0) {
      for (const checklist of offlineChecklists) {
        await saveChecklist(checklist);
      }
      localStorage.removeItem('offlineChecklists');
    }

    // Sync offline accidents
    const offlineAccidents = JSON.parse(localStorage.getItem('offlineAccidents') || '[]');
    if (offlineAccidents.length > 0) {
      for (const accident of offlineAccidents) {
        await saveAccidentReport(accident);
      }
      localStorage.removeItem('offlineAccidents');
    }
  } catch (error) {
    console.error('Error syncing offline data:', error);
    throw error;
  }
};

// Analytics and Reporting
export const getDashboardStats = async () => {
  try {
    const [checklists, accidents] = await Promise.all([
      getChecklists(),
      getAccidentReports()
    ]);

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const todayChecklists = checklists.filter(c => 
      new Date(c.timestamp) >= today
    );
    
    const todayAccidents = accidents.filter(a => 
      new Date(a.timestamp) >= today
    );

    const uniqueDrivers = new Set(checklists.map(c => c.driverName)).size;
    const uniqueTrucks = new Set(checklists.map(c => c.licensePlate)).size;

    return {
      totalChecklists: checklists.length,
      totalAccidents: accidents.length,
      todayChecklists: todayChecklists.length,
      todayAccidents: todayAccidents.length,
      uniqueDrivers,
      uniqueTrucks,
      completionRate: checklists.length > 0 ? 
        (checklists.filter(c => c.completedItems.length === c.items.length).length / checklists.length) * 100 : 0
    };
  } catch (error) {
    console.error('Error getting dashboard stats:', error);
    throw error;
  }
}; 