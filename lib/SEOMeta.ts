const config = {
  '/': {
    locale: 'en_US',
    title: "Full Context Development",
    description: "The homepage of Full Context Software Development",
    openGraph: {
      url: 'https://fullcontextdevelopment.com',
      title: 'Full Context Development',
      description: 'Where you can learn the art of tech decisions',
      images: [
        {
          url: 'https://fullcontextdevelopment.com/book.png',
          width: 776,
          height: 1083,
          alt: 'The cover design for the Full Context Software Development book.',
          type: 'image/png',
        },
      ],
      site_name: 'Full Context Development',
      type: 'website'
    },
    twitter: {
      handle: '@fullctxdev',
      site: '@fullctxdev',
      cardType: 'summary_large_image',
    }
  }
}


// export const getSEOMeta = page => config[page] || {
//   openGraph: {
//     type: 'website',
//     locale: 'en_US',
//     url: 'https://fullcontextdevelopment.com/',
//     site_name: 'Full Context Development',
//   },
//   twitter: {
//     handle: '@fullctxdev',
//     site: '@fullctxdev',
//     cardType: 'summary_large_image',
//   }
// }

export const getSEOMeta = page => {
  console.log(page)
  return config[page] || {
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url: 'https://fullcontextdevelopment.com/',
      site_name: 'Full Context Development',
    },
    twitter: {
      handle: '@fullctxdev',
      site: '@fullctxdev',
      cardType: 'summary_large_image',
    }
  }
}