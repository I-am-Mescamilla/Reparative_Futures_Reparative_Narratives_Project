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
      group: 'demarcations',
    }
  ],

  // Layers that are ALREADY in the style
  styleLayers: [
    {
      id: 'j-ms-neighborhoods',
      label: 'Neighborhoods',
      enableHover: true,
      group: 'demarcations',
      hoverProps: [
        { key: 'NAME', label: 'Name' }
      ]
    },
    
    {
      id: 'road-primary',
      label: 'Primary Roads',
      enableHover: false,
      group: 'demarcations',
    },

    {
      id: 'j-ms-wards',
      label: 'City Wards',
      enableHover: true,
      group: 'demarcations',
      hoverProps: [
        { key: 'POPULATION', label: 'Population' },
        { key: 'MEMBER',     label: 'Representative' },
        { key: 'MEMBER_em',  label: 'Email' }
      ]
    },

    {
      id: 'j-ms-historiccity',
      label: 'Historic City Limits',
      enableHover: true,
      group: 'demarcations',
      hoverProps: [
        { key: 'ADD_YR', label: 'Annexation Year' }
      ]
      ,
      legend: [
        { range: '1822', color: '#F8F8BA' },
    { range: '1840', color: '#F9E58E' },
    { range: '1874', color: '#FFD060' },
    { range: '1903', color: '#FEBD55' },
    { range: '1908', color: '#FFA646' },
    { range: '1910', color: '#FF8E3E' },
    { range: '1911', color: '#FF763D' },
    { range: '1923', color: '#FA5F4D' },
    { range: '1925', color: '#F04860' },
    { range: '1928', color: '#E23774' },
    { range: '1949', color: '#CE338A' },
    { range: '1960', color: '#B8329D' },
    { range: '1964', color: '#9F33AB' },
    { range: '1971', color: '#833CB5' },
    { range: '1976', color: '#6543B6' },
    { range: '1997', color: '#4249AF' },
    { range: 'Ater 1997', color: '#8A8A8A' }
      ]
    },

    {
      id: 'EDU_12th',
      label: 'Educational Attainment - 12th',
      enableHover: true,
      group: 'education',
      hoverProps: [
        { key: 'EDU_12th', label: 'Population Percentage' }
      ],
      legend: [
        { range: '0% – 1.1%', color: '#CEF8B9' },
        { range: '1.1% – 3.5%', color: '#8CD06D' },
        { range: '3.5% – 7.1%', color: '#70B950' },
        { range: '7.1% – 11.8%', color: '#58A437' },
        { range: '11.8% – 22.1%', color: '#408F1E' }
      ]
    },
    {
      id: 'EDU_HS',
      label: 'Educational Attainment - Highschool Diploma',
      enableHover: true,
      group: 'education',
      hoverProps: [
        { key: 'EDU_HighSc', label: 'Population Percentage' }
      ],
      legend: [
        { range: '0% – 9.7%', color: '#CEF8B9' },
        { range: '9.7% – 18.6%', color: '#8CD06D' },
        { range: '18.6% – 27.7%', color: '#70B950' },
        { range: '27.7% – 38.7%', color: '#58A437' },
        { range: '38.7% – 73.7%', color: '#408F1E' }
      ]
    },
    {
      id: 'EDU_Bach',
      label: 'Educational Attainment - Bachelor and beyond',
      enableHover: true,
      group: 'education',
      hoverProps: [
        { key: 'EDU_Bach+', label: 'Population Percentage' }
      ],
      legend: [
        { range: '0% – 14.51%', color: '#CEF8B9' },
        { range: '14.51% – 27.32%', color: '#8CD06D' },
        { range: '27.32% – 41.24%', color: '#70B950' },
        { range: '41.24% – 56.69%', color: '#58A437' },
        { range: '56.69% – 81.22%', color: '#408F1E' }
      ]
    },
    {
      id: 'POP_TotNet',
      label: 'Population - Total',
      enableHover: true,
      group: 'population',
      hoverProps: [
        { key: 'POP_TotNet', label: 'Total Population' }
      ],
      legend: [
        { range: '0 – 900', color: '#9AE2EF' },
        { range: '900 – 1,300', color: '#77B8CA' },
        { range: '1,300 – 1,800', color: '#65A5B8' },
        { range: '1,800 – 2,500', color: '#5490A6' },
        { range: '2,500 – 4,200', color: '#438098' }
      ]
    },
    {
      id: 'POP_Dens',
      label: 'Population - Density',
      enableHover: true,
      group: 'population',
      hoverProps: [
        { key: 'POP_Dens', label: 'People per squared kilometer' }
      ],
      legend: [
        { range: '0 – 400', color: '#DCB0EE' },
        { range: '400 – 900', color: '#C784F1' },
        { range: '900 – 1,500', color: '#BB6EF2' },
        { range: '1,500 – 2,300', color: '#AB54F2' },
        { range: '2,300 – 3,500', color: '#9D3AF2' }
      ]
    },
    {
      id: 'POP_PovPer',
      label: 'Population - Poverty',
      enableHover: true,
      group: 'population',
      hoverProps: [
        { key: 'POP_PovPer', label: 'Population Percentage' }
      ],
      legend: [
        { range: '0% – 11%', color: '#F8DDAF' },
        { range: '11% – 25%', color: '#F2AF78' },
        { range: '25% – 42%', color: '#EC9A5F' },
        { range: '42% – 64%', color: '#E58143' },
        { range: '64% – 94%', color: '#DD6A27' }
      ]
    },
    {
      id: 'POP_-5yrs',
      label: 'Population - Under 5 years old',
      enableHover: true,
      group: 'population',
      hoverProps: [
        { key: 'POP_-5yrs', label: 'Total Population' }
      ],
      legend: [
        { range: '0 – 50', color: '#FCFBFD' },
        { range: '50 – 120', color: '#DCDBEC' },
        { range: '120 – 210', color: '#A39FCB' },
        { range: '210 – 370', color: '#6A51A3' },
        { range: '370 – 660', color: '#3F007D' }
      ]
    },
    {
      id: 'POP_5-18yr',
      label: 'Population - 5 to 17 yers old',
      enableHover: true,
      group: 'population',
      hoverProps: [
        { key: 'POP_5-18yr', label: 'Total Population' }
      ],
      legend: [
        { range: '0 – 120', color: '#FCFBFD' },
        { range: '120 – 240', color: '#DCDBEC' },
        { range: '240 – 370', color: '#A39FCB' },
        { range: '370 – 540', color: '#6A51A3' },
        { range: '540 – 810', color: '#3F007D' }
      ]
    },
    {
      id: 'POP_Unempl',
      label: 'Population - Unemployment',
      enableHover: true,
      group: 'population',
      hoverProps: [
        { key: 'POP_Unempl', label: 'Population Percentage' }
      ],
      legend: [
        { range: '0% – 2%', color: '#FEEBE2' },
        { range: '2% – 5.6%', color: '#FBB4B9' },
        { range: '5.6% – 9.9%', color: '#F768A1' },
        { range: '9.9% – 16.6%', color: '#C51B8A' },
        { range: '16.6% – 32.7%', color: '#7A0177' }
      ]
    },
    {
      id: 'HH_ChldPov',
      label: 'Households - With children under poverty',
      enableHover: true,
      group: 'households',
      hoverProps: [
        { key: 'HH_ChldPov', label: 'Households Percentage' }
      ],
      legend: [
        { range: '0% – 5.6%', color: '#F8DDAF' },
        { range: '5.6% – 15.9%', color: '#F2AF78' },
        { range: '15.9% – 29%', color: '#EC9A5F' },
        { range: '29% – 46.1%', color: '#E58143' },
        { range: '46.1% – 87.3%', color: '#DD6A27' }
      ]
    },
    {
      id: 'HH_MedInco',
      label: 'Households - Median Income',
      enableHover: true,
      group: 'households',
      hoverProps: [
        { key: 'HH_MedInco', label: 'USD per year' }
      ],
      legend: [
        { range: '$0 – $31,500', color: '#8D00A3' },
        { range: '$31,500 – $57,500', color: '#FF9EFF' },
        { range: '$57,500 – $87,000', color: '#F5F5F5' },
        { range: '$87,000 – $126,500', color: '#7DDF68' },
        { range: '$126,500 – $176,500', color: '#27C016' }
      ]
    },
    {
      id: 'HH_Vacancy',
      label: 'Households - Vacancy',
      enableHover: true,
      group: 'households',
      hoverProps: [
        { key: 'HH_Vacancy', label: 'Households Percentage' }
      ],
      legend: [
        { range: '0% – 4.8%', color: '#FFBA7A' },
        { range: '4.8% – 12.5%', color: '#FE662F' },
        { range: '12.5% – 20.3%', color: '#EF350B' },
        { range: '20.3% – 31.9%', color: '#CC0E00' },
        { range: '31.9% – 49.5%', color: '#A30000' }
      ]
    },
    {
      id: 'HH_Total',
      label: 'Households - Total',
      enableHover: true,
      group: 'households',
      hoverProps: [
        { key: 'HH_Total', label: 'Total Households' }
      ],
      legend: [
        { range: '0 – 350', color: '#9AE2EF' },
        { range: '350 – 500', color: '#77B8CA' },
        { range: '500 – 700', color: '#65A5B8' },
        { range: '700 – 1,000', color: '#5490A6' },
        { range: '1,000 – 1,650', color: '#438098' }
      ]
    },
    {
      id: 'HH_CoHabP',
      label: 'Households - Co-habitation type with children',
      enableHover: true,
      group: 'households',
      hoverProps: [
        { key: 'HH_CoHabP', label: 'Households Percentage' }
      ],
      legend: [
        { range: '0% – 1.6%', color: '#DEF5E5' },
        { range: '1.6% – 5%', color: '#4BC2AD' },
        { range: '5% – 9.6%', color: '#357BA3' },
        { range: '9.6% – 17.3%', color: '#3E356B' },
        { range: '17.3% – 26.2%', color: '#261C58' }
      ]
    },
    {
      id: 'HH_MarrPer',
      label: 'Households - Married type with children',
      enableHover: true,
      group: 'households',
      hoverProps: [
        { key: 'HH_MarrPer', label: 'Households Percentage' }
      ],
      legend: [
        { range: '0% – 6.2%', color: '#DEF5E5' },
        { range: '6.2% – 14.3%', color: '#4BC2AD' },
        { range: '14.3% – 24%', color: '#357BA3' },
        { range: '24% – 35.1%', color: '#3E356B' },
        { range: '35.1% – 67%', color: '#261C58' }
      ]
    },
    {
      id: 'HH_FemPer',
      label: 'Households - Female type with children',
      enableHover: true,
      group: 'households',
      hoverProps: [
        { key: 'HH_FemPer', label: 'Households Percentage' }
      ],
      legend: [
        { range: '0% – 4.4%', color: '#DEF5E5' },
        { range: '4.4% – 12%', color: '#4BC2AD' },
        { range: '12% – 21.5%', color: '#357BA3' },
        { range: '21.5% – 35.7%', color: '#3E356B' },
        { range: '35.7% – 54.7%', color: '#261C58' }
      ]
    },
    {
      id: 'HH_MalPer',
      label: 'Households - Male type with children',
      enableHover: true,
      group: 'households',
      hoverProps: [
        { key: 'HH_MalPer', label: 'Households Percentage' }
      ],
      legend: [
        { range: '0% – 1.3%', color: '#DEF5E5' },
        { range: '1.3% – 4.5%', color: '#4BC2AD' },
        { range: '4.5% – 10.5%', color: '#357BA3' },
        { range: '10.5% – 18.9%', color: '#3E356B' },
        { range: '18.9% – 40.4%', color: '#261C58' }
      ]
    },
  ],



};
