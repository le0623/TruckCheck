export interface AccidentFormField {
  id: string;
  type: 'text' | 'date' | 'time' | 'textarea' | 'select' | 'radio' | 'checkbox';
  label: {
    en: string;
    es: string;
  };
  placeholder?: {
    en: string;
    es: string;
  };
  required: boolean;
  options?: Array<{
    value: string;
    label: {
      en: string;
      es: string;
    };
  }>;
}

export const accidentFormFields: AccidentFormField[] = [
  // Operator Information
  {
    id: 'operatorName',
    type: 'text',
    label: { en: 'Operator Name', es: 'Nombre del Operador' },
    placeholder: { en: 'Enter operator name', es: 'Ingrese nombre del operador' },
    required: true
  },
  {
    id: 'dateOfBirth',
    type: 'date',
    label: { en: 'Date of Birth', es: 'Fecha de Nacimiento' },
    required: false
  },
  {
    id: 'licenseNumber',
    type: 'text',
    label: { en: 'License Number and State', es: 'Número de Licencia y Estado' },
    placeholder: { en: 'License number and state', es: 'Número de licencia y estado' },
    required: true
  },
  {
    id: 'phone',
    type: 'text',
    label: { en: 'Phone', es: 'Teléfono' },
    placeholder: { en: 'Enter phone number', es: 'Ingrese número de teléfono' },
    required: true
  },
  {
    id: 'address',
    type: 'textarea',
    label: { en: 'Address', es: 'Dirección' },
    placeholder: { en: 'Enter full address', es: 'Ingrese dirección completa' },
    required: true
  },

  // Accident Information
  {
    id: 'dateOfAccident',
    type: 'date',
    label: { en: 'Date of Accident', es: 'Fecha del Accidente' },
    required: true
  },
  {
    id: 'timeOfAccident',
    type: 'time',
    label: { en: 'Time of Accident (AM/PM)', es: 'Hora del Accidente (AM/PM)' },
    required: false
  },
  {
    id: 'locationOfAccident',
    type: 'text',
    label: { en: 'Location of Accident', es: 'Ubicación del Accidente' },
    placeholder: { en: 'Street address or intersection', es: 'Dirección de calle o intersección' },
    required: true
  },
  {
    id: 'description',
    type: 'textarea',
    label: { en: 'Description of Accident (include non-vehicle property damage)', es: 'Descripción del Accidente (incluya daños a propiedad que no sea de vehículos)' },
    placeholder: { en: 'Describe what happened...', es: 'Describa qué pasó...' },
    required: true
  },

  // Vehicle Information
  {
    id: 'vehicleYear',
    type: 'text',
    label: { en: 'Vehicle Year/Make/Model', es: 'Año/Marca/Modelo del Vehículo' },
    placeholder: { en: 'e.g., 2020 Ford F-150', es: 'ej., 2020 Ford F-150' },
    required: true
  },
  {
    id: 'vinNumber',
    type: 'text',
    label: { en: 'VIN Number', es: 'Número VIN' },
    placeholder: { en: 'Enter VIN number', es: 'Ingrese número VIN' },
    required: true
  },
  {
    id: 'plateNumber',
    type: 'text',
    label: { en: 'Plate Number and State', es: 'Número de Placa y Estado' },
    placeholder: { en: 'License plate and state', es: 'Placa y estado' },
    required: true
  },

  // Other Vehicle Involvement
  {
    id: 'otherVehicleInvolved',
    type: 'radio',
    label: { en: 'Was another vehicle involved?', es: '¿Se vio implicado otro vehículo?' },
    required: true,
    options: [
      { value: 'yes', label: { en: 'Yes', es: 'Sí' } },
      { value: 'no', label: { en: 'No', es: 'No' } }
    ]
  },

  // Injuries
  {
    id: 'injuries',
    type: 'radio',
    label: { en: 'Was anyone injured in this accident?', es: '¿Alguien salió lesionado en este accidente?' },
    required: true,
    options: [
      { value: 'yes', label: { en: 'Yes', es: 'Sí' } },
      { value: 'no', label: { en: 'No', es: 'No' } }
    ]
  },

  // Police Involvement
  {
    id: 'policeCalled',
    type: 'radio',
    label: { en: 'Were the police called to the scene?', es: '¿La policía fue llamada al lugar del accidente?' },
    required: true,
    options: [
      { value: 'yes', label: { en: 'Yes', es: 'Sí' } },
      { value: 'no', label: { en: 'No', es: 'No' } }
    ]
  },
  {
    id: 'policeReport',
    type: 'text',
    label: { en: 'Police Report Number', es: 'Número de Reporte de Policía' },
    placeholder: { en: 'If police were called', es: 'Si la policía fue llamada' },
    required: false
  },

  // Insurance Information
  {
    id: 'insuranceCompany',
    type: 'text',
    label: { en: 'Name of Your Insurance Company', es: 'Nombre de Su Compañía de Seguros' },
    placeholder: { en: 'Insurance company name', es: 'Nombre de la compañía de seguros' },
    required: false
  },
  {
    id: 'claimNumber',
    type: 'text',
    label: { en: 'Claim Number', es: 'Número de Reclamación' },
    placeholder: { en: 'If available', es: 'Si está disponible' },
    required: false
  },

  // Weather and Road Conditions
  {
    id: 'weatherConditions',
    type: 'select',
    label: { en: 'Weather Conditions', es: 'Condiciones Climáticas' },
    required: false,
    options: [
      { value: '', label: { en: 'Select weather', es: 'Seleccionar clima' } },
      { value: 'clear', label: { en: 'Clear', es: 'Despejado' } },
      { value: 'rainy', label: { en: 'Rainy', es: 'Lluvioso' } },
      { value: 'snowy', label: { en: 'Snowy', es: 'Nevado' } },
      { value: 'foggy', label: { en: 'Foggy', es: 'Neblinoso' } },
      { value: 'windy', label: { en: 'Windy', es: 'Ventoso' } }
    ]
  },
  {
    id: 'roadConditions',
    type: 'select',
    label: { en: 'Road Conditions', es: 'Condiciones de la Carretera' },
    required: false,
    options: [
      { value: '', label: { en: 'Select condition', es: 'Seleccionar condición' } },
      { value: 'dry', label: { en: 'Dry', es: 'Seco' } },
      { value: 'wet', label: { en: 'Wet', es: 'Mojado' } },
      { value: 'icy', label: { en: 'Icy', es: 'Helado' } },
      { value: 'snow-covered', label: { en: 'Snow-covered', es: 'Cubierto de nieve' } },
      { value: 'construction', label: { en: 'Construction', es: 'Construcción' } }
    ]
  },

  // Additional Information
  {
    id: 'otherVehiclesInvolved',
    type: 'text',
    label: { en: 'Other Vehicles Involved', es: 'Otros Vehículos Involucrados' },
    placeholder: { en: 'Number and types of vehicles', es: 'Número y tipos de vehículos' },
    required: false
  },
  {
    id: 'injuriesDescription',
    type: 'textarea',
    label: { en: 'Description of Injuries', es: 'Descripción de Lesiones' },
    placeholder: { en: 'Describe any injuries', es: 'Describa cualquier lesión' },
    required: false
  }
];

// Helper function to get form fields in specific language
export const getAccidentFormFields = (language: 'en' | 'es') => {
  return accidentFormFields.map(field => ({
    ...field,
    label: field.label[language],
    placeholder: field.placeholder ? field.placeholder[language] : undefined,
    options: field.options?.map(option => ({
      ...option,
      label: option.label[language]
    }))
  }));
}; 