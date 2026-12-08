window.APP_CONFIG = {
  // your map basics
  mapboxToken: 'pk.eyJ1IjoibWVzY2FtaWxsYS1hcmNoIiwiYSI6ImNtc3llanR2MDA2djUyd3NleTBtM24xNnEifQ.Gw6L9vHeH2XZ0O98PUmvzg',
  styleUrl: 'mapbox://styles/mescamilla-arch/cmfby113e000h01s40060h9iy',
  center: [-90.1847, 32.2988],
  zoom: 10.5,
  pitch: 5,
  projection: 'globe',
  schoolsLayerId: 'j-ms-publicschools',

  //  corresponds to your `addSource`
  extraSources: [
    {
      id: 'city_limits',
      spec: {
        type: 'vector',
        url: 'mapbox://mescamilla-arch.75l28uxy'
      }
    }
  ],

  //  corresponds to your `addLayer`
  extraLayers: [
    {
      id: 'CityLimits',
      type: 'line',
      source: 'city_limits',
      'source-layer': 'J_MS_CityLimits-51cgsj',
      paint: {
        'line-color': '#ffffff',
        'line-opacity': 1,
      },
      layout: { visibility: 'visible' }, // start hidden for checkbox control
      label: 'Jackson City Limits',         // used in the dashboard toggle
      hoverProps: [], // used in hover popup
      enableHover: false,
    }
  ],

  // Layers that are ALREADY in the style
  styleLayers: [
    { 
      id: 'road-primary',
      label: 'Primary Roads',
      enableHover: false
    },
  
    {
      id: 'j-ms-wards',
      label: 'City Wards',
      enableHover: true,
      hoverProps: [
        { key: 'POPULATION', label: 'Population' },
        { key: 'MEMBER',     label: 'Representative' },
        { key: 'MEMBER_em',  label: 'Email' }
      ]
    },
  
    {
      id: 'EDU_12th',
      label: 'Educational Attainment - 12th',
      enableHover: true,
      hoverProps: [
        { key: 'EDU_12th', label: 'Population Percentage' }
      ]
    },
    {
      id: 'EDU_HS',
      label: 'Educational Attainment - Highschool Diploma',
      enableHover: true,
      hoverProps: [
        { key: 'EDU_HighSc', label: 'Population Percentage' }
      ]
    },
    {
      id: 'EDU_Bach',
      label: 'Educational Attainment - Bachelor and beyond',
      enableHover: true,
      hoverProps: [
        { key: 'EDU_Bach+', label: 'Population Percentage' }
      ]
    },
    {
      id: 'POP_TotNet',
      label: 'Population - Total',
      enableHover: true,
      hoverProps: [
        { key: 'POP_TotNet', label: 'Total Population' }
      ]
    },
    {
      id: 'POP_Dens',
      label: 'Population - Density',
      enableHover: true,
      hoverProps: [
        { key: 'POP_Dens', label: 'People per squared kilometer' }
      ]
    },
    {
      id: 'POP_PovPer',
      label: 'Population - Poverty',
      enableHover: true,
      hoverProps: [
        { key: 'POP_PovPer', label: 'Population Percentage' }
      ]
    },
    {
      id: 'POP_-5yrs',
      label: 'Population - Under 5 years old',
      enableHover: true,
      hoverProps: [
        { key: 'POP_-5yrs', label: 'Total Population' }
      ]
    },
    {
      id: 'POP_5-18yr',
      label: 'Population - 5 to 17 yers old',
      enableHover: true,
      hoverProps: [
        { key: 'POP_5-18yr', label: 'Total Population' }
      ]
    },
    {
      id: 'POP_Unempl',
      label: 'Population - Unemployment',
      enableHover: true,
      hoverProps: [
        { key: 'POP_Unempl', label: 'Population Percentage' }
      ]
    },
    {
      id: 'HH_ChldPov',
      label: 'Households - With children under poverty',
      enableHover: true,
      hoverProps: [
        { key: 'HH_ChldPov', label: 'Households Percentage' }
      ]
    },
    {
      id: 'HH_MedInco',
      label: 'Households - Median Income',
      enableHover: true,
      hoverProps: [
        { key: 'HH_MedInco', label: 'USD per year' }
      ]
    },
    {
      id: 'HH_Vacancy',
      label: 'Households - Vacancy',
      enableHover: true,
      hoverProps: [
        { key: 'HH_Vacancy', label: 'Households Percentage' }
      ]
    },
    {
      id: 'HH_Total',
      label: 'Households - Total',
      enableHover: true,
      hoverProps: [
        { key: 'HH_Total', label: 'Total Households' }
      ]
    },
    {
      id: 'HH_CoHabP',
      label: 'Households - Co-habitation type with children',
      enableHover: true,
      hoverProps: [
        { key: 'HH_CoHabP', label: 'Households Percentage' }
      ]
    },
    {
      id: 'HH_MarrPer',
      label: 'Households - Married type with children',
      enableHover: true,
      hoverProps: [
        { key: 'HH_MarrPer', label: 'Households Percentage' }
      ]
    },
    {
      id: 'HH_FemPer',
      label: 'Households - Female type with children',
      enableHover: true,
      hoverProps: [
        { key: 'HH_FemPer', label: 'Households Percentage' }
      ]
    },
    {
      id: 'HH_MalPer',
      label: 'Households - Male type with children',
      enableHover: true,
      hoverProps: [
        { key: 'HH_MalPer', label: 'Households Percentage' }
      ]
    },
  ],



};
