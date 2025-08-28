import { useState, useCallback } from 'react';

export type Language = 'en' | 'es';

export interface Translations {
  // Common
  common: {
    submit: string;
    cancel: string;
    back: string;
    next: string;
    save: string;
    loading: string;
    error: string;
    success: string;
    required: string;
    optional: string;
  };

  // Driver Interface
  driver: {
    title: string;
    subtitle: string;
    scanInstructions: string;
    dailyChecklist: string;
    dailyChecklistDesc: string;
    accidentReport: string;
    accidentReportDesc: string;
    changeDriverInfo: string;
  };

  // Driver Info Form
  driverInfo: {
    title: string;
    driverName: string;
    driverNamePlaceholder: string;
    licensePlate: string;
    licensePlatePlaceholder: string;
    continue: string;
    saving: string;
    infoNote: string;
  };

  // Checklist
  checklist: {
    title: string;
    progress: string;
    submitChecklist: string;
    submitting: string;
    requiredNote: string;
    categories: {
      preTrip: string;
      safety: string;
      documentation: string;
      loadSecurity: string;
    };
  };

  // Accident Report
  accident: {
    title: string;
    submitReport: string;
    submitting: string;
    accidentDetails: string;
    conditions: string;
    additionalInfo: string;
    photos: string;
    takePhoto: string;
    uploadPhotos: string;
    dragDropText: string;
    dragDropActive: string;
    maxPhotos: string;
    uploadedPhotos: string;
    weatherConditions: {
      clear: string;
      rainy: string;
      snowy: string;
      foggy: string;
      windy: string;
    };
    roadConditions: {
      dry: string;
      wet: string;
      icy: string;
      snowCovered: string;
      construction: string;
    };
  };

  // Admin
  admin: {
    login: {
      title: string;
      subtitle: string;
      email: string;
      password: string;
      signIn: string;
      signingIn: string;
      accessNote: string;
    };
    dashboard: {
      title: string;
      welcome: string;
      signOut: string;
      checklists: string;
      accidents: string;
      search: string;
      searchPlaceholder: string;
      filter: string;
      clearFilters: string;
      export: string;
      progress: string;
      noData: string;
      noDataDesc: string;
    };
  };

  // Form Fields
  fields: {
    dateOfAccident: string;
    timeOfAccident: string;
    locationOfAccident: string;
    locationPlaceholder: string;
    description: string;
    descriptionPlaceholder: string;
    weatherConditions: string;
    roadConditions: string;
    otherVehiclesInvolved: string;
    otherVehiclesPlaceholder: string;
    injuries: string;
    injuriesPlaceholder: string;
    policeReport: string;
    policeReportPlaceholder: string;
    insuranceCompany: string;
    insuranceCompanyPlaceholder: string;
    claimNumber: string;
    claimNumberPlaceholder: string;
    dateOfBirth: string;
    licenseNumber: string;
    vinNumber: string;
    plateNumber: string;
    phone: string;
    email: string;
    address: string;
    witnessInfo: string;
    otherVehicleInfo: string;
    injuredPerson1: string;
    injuredPerson2: string;
    personType: {
      driverYourVehicle: string;
      passengerYourVehicle: string;
      driverOtherVehicle: string;
      passengerOtherVehicle: string;
    };
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    common: {
      submit: 'Submit',
      cancel: 'Cancel',
      back: 'Back',
      next: 'Next',
      save: 'Save',
      loading: 'Loading...',
      error: 'Error',
      success: 'Success',
      required: 'Required',
      optional: 'Optional',
    },
    driver: {
      title: 'TruckCheck',
      subtitle: 'Driver Safety & Compliance System',
      scanInstructions: 'Scan the QR code in your truck to access this system',
      dailyChecklist: 'Daily Checklist',
      dailyChecklistDesc: 'Complete pre-trip inspection checklist',
      accidentReport: 'Accident Report',
      accidentReportDesc: 'Report an accident or incident',
      changeDriverInfo: 'Change driver info',
    },
    driverInfo: {
      title: 'Driver Information',
      driverName: 'Driver Full Name *',
      driverNamePlaceholder: 'Enter your full name',
      licensePlate: 'Truck License Plate *',
      licensePlatePlaceholder: 'Enter license plate number',
      continue: 'Continue',
      saving: 'Saving...',
      infoNote: 'This information will be used to track your submissions',
    },
    checklist: {
      title: 'Daily Checklist',
      progress: 'Progress',
      submitChecklist: 'Submit Checklist',
      submitting: 'Submitting...',
      requiredNote: 'All required items must be completed before submission',
      categories: {
        preTrip: 'Pre-Trip Inspection',
        safety: 'Safety Equipment',
        documentation: 'Documentation',
        loadSecurity: 'Load Security',
      },
    },
    accident: {
      title: 'Accident Report',
      submitReport: 'Submit Accident Report',
      submitting: 'Submitting...',
      accidentDetails: 'Accident Details',
      conditions: 'Conditions',
      additionalInfo: 'Additional Information',
      photos: 'Photos',
      takePhoto: 'Take Photo',
      uploadPhotos: 'Upload Photos',
      dragDropText: 'Drag & drop photos here, or click to select',
      dragDropActive: 'Drop photos here...',
      maxPhotos: 'Max 10 photos, 5MB each',
      uploadedPhotos: 'Uploaded Photos',
      weatherConditions: {
        clear: 'Clear',
        rainy: 'Rainy',
        snowy: 'Snowy',
        foggy: 'Foggy',
        windy: 'Windy',
      },
      roadConditions: {
        dry: 'Dry',
        wet: 'Wet',
        icy: 'Icy',
        snowCovered: 'Snow-covered',
        construction: 'Construction',
      },
    },
    admin: {
      login: {
        title: 'Admin Login',
        subtitle: 'Access the TruckCheck admin dashboard',
        email: 'Email Address',
        password: 'Password',
        signIn: 'Sign In',
        signingIn: 'Signing in...',
        accessNote: 'Access restricted to authorized personnel only',
      },
      dashboard: {
        title: 'TruckCheck Admin',
        welcome: 'Welcome',
        signOut: 'Sign Out',
        checklists: 'Daily Checklists',
        accidents: 'Accident Reports',
        search: 'Search',
        searchPlaceholder: 'Driver name or license plate...',
        filter: 'Filter',
        clearFilters: 'Clear Filters',
        export: 'Export to CSV',
        progress: 'Progress',
        noData: 'No data found',
        noDataDesc: 'No submissions match your current filters',
      },
    },
    fields: {
      dateOfAccident: 'Date of Accident *',
      timeOfAccident: 'Time of Accident',
      locationOfAccident: 'Location of Accident *',
      locationPlaceholder: 'Street address or intersection',
      description: 'Description of Accident *',
      descriptionPlaceholder: 'Describe what happened...',
      weatherConditions: 'Weather Conditions',
      roadConditions: 'Road Conditions',
      otherVehiclesInvolved: 'Other Vehicles Involved',
      otherVehiclesPlaceholder: 'Number and types of vehicles',
      injuries: 'Injuries',
      injuriesPlaceholder: 'Describe any injuries',
      policeReport: 'Police Report Number',
      policeReportPlaceholder: 'If police were called',
      insuranceCompany: 'Insurance Company',
      insuranceCompanyPlaceholder: 'Insurance company name',
      claimNumber: 'Claim Number',
      claimNumberPlaceholder: 'If available',
      dateOfBirth: 'Date of Birth',
      licenseNumber: 'License Number and State',
      vinNumber: 'VIN Number',
      plateNumber: 'Plate Number and State',
      phone: 'Phone',
      email: 'Email',
      address: 'Address',
      witnessInfo: 'Witness Information',
      otherVehicleInfo: 'Other Vehicle Information',
      injuredPerson1: 'Injured Person 1 - Name',
      injuredPerson2: 'Injured Person 2 - Name',
      personType: {
        driverYourVehicle: 'Driver of Your Vehicle',
        passengerYourVehicle: 'Passenger in Your Vehicle',
        driverOtherVehicle: 'Driver of Other Vehicle',
        passengerOtherVehicle: 'Passenger in Other Vehicle',
      },
    },
  },
  es: {
    common: {
      submit: 'Enviar',
      cancel: 'Cancelar',
      back: 'Atrás',
      next: 'Siguiente',
      save: 'Guardar',
      loading: 'Cargando...',
      error: 'Error',
      success: 'Éxito',
      required: 'Requerido',
      optional: 'Opcional',
    },
    driver: {
      title: 'TruckCheck',
      subtitle: 'Sistema de Seguridad y Cumplimiento para Conductores',
      scanInstructions: 'Escanee el código QR en su camión para acceder a este sistema',
      dailyChecklist: 'Lista de Verificación Diaria',
      dailyChecklistDesc: 'Complete la lista de verificación de inspección previa al viaje',
      accidentReport: 'Reporte de Accidente',
      accidentReportDesc: 'Reportar un accidente o incidente',
      changeDriverInfo: 'Cambiar información del conductor',
    },
    driverInfo: {
      title: 'Información del Conductor',
      driverName: 'Nombre Completo del Conductor *',
      driverNamePlaceholder: 'Ingrese su nombre completo',
      licensePlate: 'Placa del Camión *',
      licensePlatePlaceholder: 'Ingrese el número de placa',
      continue: 'Continuar',
      saving: 'Guardando...',
      infoNote: 'Esta información se utilizará para rastrear sus envíos',
    },
    checklist: {
      title: 'Lista de Verificación Diaria',
      progress: 'Progreso',
      submitChecklist: 'Enviar Lista de Verificación',
      submitting: 'Enviando...',
      requiredNote: 'Todos los elementos requeridos deben completarse antes del envío',
      categories: {
        preTrip: 'Inspección Previa al Viaje',
        safety: 'Equipo de Seguridad',
        documentation: 'Documentación',
        loadSecurity: 'Seguridad de la Carga',
      },
    },
    accident: {
      title: 'Reporte de Accidente',
      submitReport: 'Enviar Reporte de Accidente',
      submitting: 'Enviando...',
      accidentDetails: 'Detalles del Accidente',
      conditions: 'Condiciones',
      additionalInfo: 'Información Adicional',
      photos: 'Fotos',
      takePhoto: 'Tomar Foto',
      uploadPhotos: 'Subir Fotos',
      dragDropText: 'Arrastre y suelte fotos aquí, o haga clic para seleccionar',
      dragDropActive: 'Suelte las fotos aquí...',
      maxPhotos: 'Máx 10 fotos, 5MB cada una',
      uploadedPhotos: 'Fotos Subidas',
      weatherConditions: {
        clear: 'Despejado',
        rainy: 'Lluvioso',
        snowy: 'Nevado',
        foggy: 'Neblinoso',
        windy: 'Ventoso',
      },
      roadConditions: {
        dry: 'Seco',
        wet: 'Mojado',
        icy: 'Helado',
        snowCovered: 'Cubierto de nieve',
        construction: 'Construcción',
      },
    },
    admin: {
      login: {
        title: 'Inicio de Sesión de Administrador',
        subtitle: 'Acceder al panel de administración de TruckCheck',
        email: 'Dirección de Correo',
        password: 'Contraseña',
        signIn: 'Iniciar Sesión',
        signingIn: 'Iniciando sesión...',
        accessNote: 'Acceso restringido solo al personal autorizado',
      },
      dashboard: {
        title: 'Administrador de TruckCheck',
        welcome: 'Bienvenido',
        signOut: 'Cerrar Sesión',
        checklists: 'Listas de Verificación Diarias',
        accidents: 'Reportes de Accidentes',
        search: 'Buscar',
        searchPlaceholder: 'Nombre del conductor o placa...',
        filter: 'Filtrar',
        clearFilters: 'Limpiar Filtros',
        export: 'Exportar a CSV',
        progress: 'Progreso',
        noData: 'No se encontraron datos',
        noDataDesc: 'Ningún envío coincide con sus filtros actuales',
      },
    },
    fields: {
      dateOfAccident: 'Fecha del Accidente *',
      timeOfAccident: 'Hora del Accidente',
      locationOfAccident: 'Ubicación del Accidente *',
      locationPlaceholder: 'Dirección de la calle o intersección',
      description: 'Descripción del Accidente *',
      descriptionPlaceholder: 'Describa qué pasó...',
      weatherConditions: 'Condiciones Climáticas',
      roadConditions: 'Condiciones de la Carretera',
      otherVehiclesInvolved: 'Otros Vehículos Involucrados',
      otherVehiclesPlaceholder: 'Número y tipos de vehículos',
      injuries: 'Lesiones',
      injuriesPlaceholder: 'Describa cualquier lesión',
      policeReport: 'Número de Reporte de Policía',
      policeReportPlaceholder: 'Si la policía fue llamada',
      insuranceCompany: 'Compañía de Seguros',
      insuranceCompanyPlaceholder: 'Nombre de la compañía de seguros',
      claimNumber: 'Número de Reclamación',
      claimNumberPlaceholder: 'Si está disponible',
      dateOfBirth: 'Fecha de Nacimiento',
      licenseNumber: 'Número de Licencia y Estado',
      vinNumber: 'Número VIN',
      plateNumber: 'Número de Placa y Estado',
      phone: 'Teléfono',
      email: 'Correo Electrónico',
      address: 'Dirección',
      witnessInfo: 'Información de Testigos',
      otherVehicleInfo: 'Información de Otro Vehículo',
      injuredPerson1: 'Persona Lesionada 1 - Nombre',
      injuredPerson2: 'Persona Lesionada 2 - Nombre',
      personType: {
        driverYourVehicle: 'Conductor de Su Vehículo',
        passengerYourVehicle: 'Pasajero en Su Vehículo',
        driverOtherVehicle: 'Conductor del Otro Vehículo',
        passengerOtherVehicle: 'Pasajero en el Otro Vehículo',
      },
    },
  },
};

export const useLanguage = () => {
  const [language, setLanguage] = useState<Language>('en');

  const t = useCallback((key: string) => {
    const keys = key.split('.');
    let value: any = translations[language];
    
    for (const k of keys) {
      value = value?.[k];
    }
    
    return value || key;
  }, [language]);

  const changeLanguage = useCallback((newLanguage: Language) => {
    setLanguage(newLanguage);
  }, []);

  return { language, t, changeLanguage };
}; 