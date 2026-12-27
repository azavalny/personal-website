const projects = [
  {
    title: 'Bin There, Recycle That: Recycle and Trash Object Detection Web App',
    award: '1st place, Drexel DragonHacks 2023',
    date: 'Apr 2023',
    link: 'https://devpost.com/software/bin-there-recycle-that',
    contributors: 'Richard Briggs and Shehryar Usman',
    summary:
      'Our React app detects if an item is recyclable or not using an object detection model trained on over 5,000 images from the TACO trash dataset. With these detections, our app recommends more sustainable products for you to use and to reduce the amount you throw away each month. This helps recycling plants reduce their cost of improperly labeled trash, and allows large companies to be more environmentally friendly by encouraging their consumers to recycle more for discounts.',
  },
  {
    title: 'Donator Pro: Donation Forecasting App',
    award: '1st place, Drexel Philly Codefest 2023',
    date: 'Mar 2023',
    link: 'https://devpost.com/software/donator-pro',
    contributors:
      'Richard Briggs, Vatsal Jain, Shehryar Usman, and Mustafa Eren',
    summary:
      'Our app uses a random forest regression model to predict the impact of you donating food and clothes to your nearest donation centers so that you can give more efficiently, help people in need get food and clothing as fast as possible, and help donation centers properly manage inventory and not waste supplies.',
  },
]

export function Projects() {
  return (
    <div className="mt-12 text-left">
      <h2 className="mb-6 text-2xl font-semibold tracking-tighter text-center">
        Hackathon Projects
      </h2>
      <div className="space-y-8">
        {projects.map(({ title, award, date, link, contributors, summary }) => (
          <div key={title}>
            <h3 className="font-bold">{title}</h3>
            <p className="mt-1 text-sm">
              <strong>{award}</strong> · {date} · With {contributors}
            </p>
            <p className="mt-1">
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 dark:text-blue-400 underline underline-offset-2 hover:text-blue-800 dark:hover:text-blue-300"
              >
                Devpost
              </a>
            </p>
            <p className="mt-1 text-neutral-600 dark:text-neutral-400">
              <em>Summary:</em>{' '}
              {summary}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
