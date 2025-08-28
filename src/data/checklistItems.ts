import { ChecklistItem } from '../types';

export interface ChecklistItemWithTranslations extends ChecklistItem {
  translations: {
    en: string;
    es: string;
  };
}

export const defaultChecklistItems: ChecklistItemWithTranslations[] = [
  // Pre-Trip Inspection - Exterior
  {
    id: 'pre-trip-1',
    text: 'Check all lights (headlights, taillights, turn signals, brake lights)',
    category: 'Pre-Trip Inspection',
    required: true,
    translations: {
      en: 'Check all lights (headlights, taillights, turn signals, brake lights)',
      es: 'Verificar todas las luces (faros, luces traseras, direccionales, luces de freno)'
    }
  },
  {
    id: 'pre-trip-2',
    text: 'Check tires for proper inflation and damage',
    category: 'Pre-Trip Inspection',
    required: true,
    translations: {
      en: 'Check tires for proper inflation and damage',
      es: 'Verificar neumáticos para inflado adecuado y daños'
    }
  },
  {
    id: 'pre-trip-3',
    text: 'Check brakes and brake system',
    category: 'Pre-Trip Inspection',
    required: true,
    translations: {
      en: 'Check brakes and brake system',
      es: 'Verificar frenos y sistema de frenos'
    }
  },
  {
    id: 'pre-trip-4',
    text: 'Check mirrors and windshield for cleanliness',
    category: 'Pre-Trip Inspection',
    required: true,
    translations: {
      en: 'Check mirrors and windshield for cleanliness',
      es: 'Verificar espejos y parabrisas para limpieza'
    }
  },
  {
    id: 'pre-trip-5',
    text: 'Check fuel level',
    category: 'Pre-Trip Inspection',
    required: true,
    translations: {
      en: 'Check fuel level',
      es: 'Verificar nivel de combustible'
    }
  },
  {
    id: 'pre-trip-6',
    text: 'Check oil level and engine fluids',
    category: 'Pre-Trip Inspection',
    required: true,
    translations: {
      en: 'Check oil level and engine fluids',
      es: 'Verificar nivel de aceite y fluidos del motor'
    }
  },
  {
    id: 'pre-trip-7',
    text: 'Check seat belts and safety equipment',
    category: 'Pre-Trip Inspection',
    required: true,
    translations: {
      en: 'Check seat belts and safety equipment',
      es: 'Verificar cinturones de seguridad y equipo de seguridad'
    }
  },
  {
    id: 'pre-trip-8',
    text: 'Check horn and emergency equipment',
    category: 'Pre-Trip Inspection',
    required: true,
    translations: {
      en: 'Check horn and emergency equipment',
      es: 'Verificar bocina y equipo de emergencia'
    }
  },
  {
    id: 'pre-trip-9',
    text: 'Check steering system',
    category: 'Pre-Trip Inspection',
    required: true,
    translations: {
      en: 'Check steering system',
      es: 'Verificar sistema de dirección'
    }
  },
  {
    id: 'pre-trip-10',
    text: 'Check suspension system',
    category: 'Pre-Trip Inspection',
    required: true,
    translations: {
      en: 'Check suspension system',
      es: 'Verificar sistema de suspensión'
    }
  },
  {
    id: 'pre-trip-11',
    text: 'Check exhaust system',
    category: 'Pre-Trip Inspection',
    required: true,
    translations: {
      en: 'Check exhaust system',
      es: 'Verificar sistema de escape'
    }
  },
  {
    id: 'pre-trip-12',
    text: 'Check battery and electrical system',
    category: 'Pre-Trip Inspection',
    required: true,
    translations: {
      en: 'Check battery and electrical system',
      es: 'Verificar batería y sistema eléctrico'
    }
  },
  
  // Safety Equipment
  {
    id: 'safety-1',
    text: 'Fire extinguisher present and accessible',
    category: 'Safety Equipment',
    required: true,
    translations: {
      en: 'Fire extinguisher present and accessible',
      es: 'Extintor de incendios presente y accesible'
    }
  },
  {
    id: 'safety-2',
    text: 'First aid kit present and complete',
    category: 'Safety Equipment',
    required: true,
    translations: {
      en: 'First aid kit present and complete',
      es: 'Botiquín de primeros auxilios presente y completo'
    }
  },
  {
    id: 'safety-3',
    text: 'Warning triangles or flares present',
    category: 'Safety Equipment',
    required: true,
    translations: {
      en: 'Warning triangles or flares present',
      es: 'Triángulos de advertencia o bengalas presentes'
    }
  },
  {
    id: 'safety-4',
    text: 'Spare tire and jack present',
    category: 'Safety Equipment',
    required: true,
    translations: {
      en: 'Spare tire and jack present',
      es: 'Neumático de repuesto y gato presentes'
    }
  },
  {
    id: 'safety-5',
    text: 'Reflective vest or safety clothing',
    category: 'Safety Equipment',
    required: true,
    translations: {
      en: 'Reflective vest or safety clothing',
      es: 'Chaleco reflectante o ropa de seguridad'
    }
  },
  
  // Documentation
  {
    id: 'docs-1',
    text: 'Driver license and medical card present',
    category: 'Documentation',
    required: true,
    translations: {
      en: 'Driver license and medical card present',
      es: 'Licencia de conducir y tarjeta médica presentes'
    }
  },
  {
    id: 'docs-2',
    text: 'Vehicle registration and insurance current',
    category: 'Documentation',
    required: true,
    translations: {
      en: 'Vehicle registration and insurance current',
      es: 'Registro del vehículo y seguro actualizados'
    }
  },
  {
    id: 'docs-3',
    text: 'Log book or ELD device functioning',
    category: 'Documentation',
    required: true,
    translations: {
      en: 'Log book or ELD device functioning',
      es: 'Libro de registro o dispositivo ELD funcionando'
    }
  },
  {
    id: 'docs-4',
    text: 'Permits and special documentation',
    category: 'Documentation',
    required: false,
    translations: {
      en: 'Permits and special documentation',
      es: 'Permisos y documentación especial'
    }
  },
  
  // Load Security
  {
    id: 'load-1',
    text: 'Load properly secured and covered',
    category: 'Load Security',
    required: true,
    translations: {
      en: 'Load properly secured and covered',
      es: 'Carga asegurada y cubierta adecuadamente'
    }
  },
  {
    id: 'load-2',
    text: 'Tarp or covering in good condition',
    category: 'Load Security',
    required: true,
    translations: {
      en: 'Tarp or covering in good condition',
      es: 'Lona o cubierta en buen estado'
    }
  },
  {
    id: 'load-3',
    text: 'Straps and tie-downs in good condition',
    category: 'Load Security',
    required: true,
    translations: {
      en: 'Straps and tie-downs in good condition',
      es: 'Correas y amarres en buen estado'
    }
  },
  {
    id: 'load-4',
    text: 'Load weight within legal limits',
    category: 'Load Security',
    required: true,
    translations: {
      en: 'Load weight within legal limits',
      es: 'Peso de la carga dentro de los límites legales'
    }
  },
  {
    id: 'load-5',
    text: 'Load height and width within limits',
    category: 'Load Security',
    required: true,
    translations: {
      en: 'Load height and width within limits',
      es: 'Altura y ancho de la carga dentro de los límites'
    }
  }
];

// Helper function to get checklist items in specific language
export const getChecklistItems = (language: 'en' | 'es'): ChecklistItem[] => {
  return defaultChecklistItems.map(item => ({
    ...item,
    text: item.translations[language]
  }));
}; 