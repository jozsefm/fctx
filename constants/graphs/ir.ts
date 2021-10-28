export const cxData = [
  {
    name:'Customer Lifecycle',
    value: 120,
    children: [  
      {  
        name: 'Awareness',
        value: 30,
      },
      {  
        name: 'Engagement',
        value: 30,
      },
      {  
        name: 'Evaluation',
        value: 30,
      },
      {  
        name: 'Purchase',
        value: 30,
      },
      {  
        name: 'Experience',
        value: 30,
      },
      {  
        name: 'Bonding',
        value: 30,
        linkWith:[  
          'Customer Engagement',
          'Customer Loyalty',
          'Getting Feedback',
          'Recommendations',
        ],
      }
    ]
  },
  {
    name:'User Experience',
    value: 80,
    linkWith:[  
      'Customer Lifecycle'
    ],
    children: [  
      {  
        name: 'Useful',
        value: 30,
        linkWith:[  
          'Evaluation',
        ],
      },
      {  
        name: 'Usable',
        value: 30,
        linkWith:[  
          'Experience',
        ],
      },
      {  
        name: 'Desirable',
        value: 30,
        linkWith:[  
          'Evaluation',
        ],
      },
      {  
        name: 'Findable',
        value: 30,
        linkWith:[  
          'Awareness',
        ],
      },
      {  
        name: 'Accessible',
        value: 30,
        linkWith:[  
          'Evaluation',
        ],
      },
      {  
        name: 'Credible',
        value: 30,
        linkWith:[  
          'Experience',
        ],
      },
      {  
        name: 'Valuable',
        value: 30,
      }
    ]
  },
  {
    name:'Customer Engagement',
    value: 75,
  },
  {
    name:'Customer Loyalty',
    value: 75,
  },
  {
    name:'Getting Feedback',
    value: 75,
  },
  {
    name:'Recommendations',
    value: 75,
  },
]