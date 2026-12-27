// Sample posts. In "body", a line starting with "## " is a heading, "- " is a list item, "> " is a quote.
const photo = (id) => `https://images.unsplash.com/photo-${id}?w=1600&h=1000&fit=crop&q=80&auto=format`;

export const posts = [
  // ── Technology ──
  {
    title: "How to get better answers from an AI assistant",
    subTitle: "Five small changes to the way you ask",
    category: "Technology",
    image: photo("1485827404703-89b55fcc595e"),
    date: "2026-12-22",
    body: `Most bad answers start with a short question. An assistant only knows what you type, so the missing details get filled in with guesses.
## Say who it is for
"Explain solar panels" could mean ten different things. "Explain solar panels to a homeowner who is comparing two quotes" gives the answer a reader and a purpose.
## Show an example
If you want a certain style, paste a short sample of it. One good example does more than a paragraph of adjectives.
## Ask for the format
- A table when you are comparing things
- A numbered list when order matters
- Three sentences when you only need the main idea
## Check anything that matters
Assistants can be wrong and still sound sure. Names, dates, prices, laws and medical facts all deserve a second source.
> Treat the first answer as a draft, not a verdict.
Then reply to it. "Shorter", "less formal" and "what did you leave out?" are three of the most useful follow-ups there are.`,
    comments: [
      ["Nadia Karim", "The tip about pasting an example changed everything for me. My emails finally sound like me.", true],
      ["Tom Becker", "I would add: ask it what information it still needs before it answers.", true],
      ["Lina Haddad", "Does this work the same way for writing code?", false],
    ],
  },
  {
    title: "Two-factor login explained in five minutes",
    subTitle: "What it protects you from, and which kind to choose",
    category: "Technology",
    image: photo("1563986768609-322da13575f3"),
    date: "2026-12-15",
    body: `A password can be guessed, reused or stolen from a website you forgot you ever joined. Two-factor login adds a second proof, so a stolen password is not enough.
## The three common kinds
- **Text message codes.** Easy to start with, but a thief who takes over your phone number receives the codes too.
- **Authenticator apps.** The code is made on your phone and works without a signal.
- **Security keys and passkeys.** They only answer to the real website, so a fake login page gets nothing.
## Where to turn it on first
Start with your email. Anyone who controls your inbox can reset almost every other password you have. Next come your bank, your cloud storage and your social accounts.
## Do not lock yourself out
When you switch it on, most services offer backup codes. Print them or keep them in a password manager. Losing your phone is much less frightening when the codes are in a drawer at home.
Text messages are the weakest of the three, but they are still far better than a password alone.`,
    comments: [
      ["Omar Saleh", "I did my email first like you said. It took about three minutes.", true],
      ["Grace Miller", "Backup codes saved me last year when my phone fell in a lake.", true],
    ],
  },
  {
    title: "What a good code review looks like",
    subTitle: "Kind, specific, and focused on what matters",
    category: "Technology",
    image: photo("1461749280684-dccba630e2f6"),
    date: "2026-12-04",
    body: `A code review is a conversation about a change, not an exam for the person who wrote it. The best ones leave both people knowing more.
## Read the goal before the code
Open the description first. If you do not know what the change is for, you can only comment on its style.
## Look for the expensive problems
- Does it do what it says, even with empty or strange input?
- Could it lose or leak someone's data?
- Will the next person understand it in six months?
Spacing and quotation marks are a job for a formatter, not a human.
## Explain the reason
"Change this" starts an argument. "This runs once per row, so a long list will be slow" starts a fix.
> Comment on the code, never on the person.
## Keep changes small
A reviewer can really think about two hundred lines. At two thousand, most people scroll to the bottom and write "looks good". If you want better reviews, send smaller changes.`,
    comments: [
      ["Marek Nowak", "Sending this to my whole team. The part about small changes is so true.", true],
      ["Priya Raman", "We label comments as 'must fix' or 'just an idea'. It helps a lot.", true],
    ],
  },
  {
    title: "The cloud is a building: a look inside a data centre",
    subTitle: "Where your photos sleep at night",
    category: "Technology",
    image: photo("1558494949-ef010cbdcc31"),
    date: "2026-11-19",
    body: `When you save a photo "to the cloud", it lands on a machine in a very real building, with walls, guards and an electricity bill.
## Rows and rows of racks
Inside, computers called servers are stacked in tall metal racks. They have no screens or keyboards. Each one may be working for hundreds of customers at once.
## Heat is the enemy
Nearly all the electricity a server uses turns into heat. Cooling is a large part of the design, which is one reason some companies build in cold places or beside water.
## Planning for things to break
- Two or more power lines, plus batteries
- Generators for longer power cuts
- Copies of your files on several machines, often in several buildings
Disks fail every day in a large data centre. You do not notice, because another copy answers instead.
## What it means for you
The cloud protects you from a broken laptop. It does not protect you from deleting a file by mistake, because the delete is copied too. Keep a separate backup of anything you could not bear to lose.`,
    comments: [["Samir Aziz", "I never thought about the heat. Great explanation.", true]],
  },
  {
    title: "How a web page crosses an ocean in a blink",
    subTitle: "The cables on the sea floor that carry the internet",
    category: "Technology",
    image: photo("1451187580459-43490279c0fa"),
    date: "2026-12-25",
    body: `Many people imagine the internet travelling through satellites. In fact, almost all data between continents goes through cables lying on the sea floor.
## Light in a thread of glass
Inside each cable are glass fibres, each about as thin as a hair. Messages are sent as flashes of light, billions of them every second.
Light in glass covers roughly 200,000 kilometres per second. London to New York is about 5,600 kilometres, so even a perfect straight cable needs around 28 milliseconds each way.
## Why distance still matters
Loading one page can take several trips back and forth. Add up those trips and a faraway website feels slow, no matter how fast your home connection is.
That is why large sites keep copies of their pictures and videos in many cities. You are usually served by the closest one.
## When a cable breaks
Fishing gear and ship anchors cause most of the damage. Traffic moves to other cables while a repair ship sails out, lifts the broken ends to the surface and joins them by hand.`,
    comments: [
      ["Elena Rossi", "Joining the cable by hand on a ship! I had no idea.", true],
      ["Yusuf Demir", "Would love a second post about how the repair ships find the break.", false],
    ],
  },
  {
    title: "Before you buy a new laptop, try these fixes",
    subTitle: "A slow computer is often a tired one, not a dead one",
    category: "Technology",
    image: photo("1518770660439-4636190af475"),
    date: "2026-10-09",
    body: `A new laptop is an expensive way to fix a full disk. Spend one evening on these steps first.
## The free fixes
- Restart it. Not sleep, a real restart.
- Remove programs that open by themselves at startup.
- Delete or move large files until at least a tenth of the disk is empty.
- Install the updates you have been postponing.
## The cheap fixes
If your laptop still has an old spinning hard disk, replacing it with a solid-state drive is the biggest improvement you can buy. Many people say it feels like a new machine.
More memory helps if you keep many browser tabs open. Check first that your model allows it, because in many thin laptops the memory is soldered in place.
## Clean the fan
Dust blocks the air, the chip gets hot, and a hot chip slows itself down on purpose. If the fan is always loud, this may be your problem.
## When to let it go
Replace it when it no longer receives security updates, or when one repair costs more than half the price of a new one.`,
    comments: [["Daniel Osei", "Changed the hard disk in my 2015 laptop and it opens in seconds now.", true]],
  },

  // ── Startup ──
  {
    title: "Build the smallest thing that could prove you wrong",
    subTitle: "What a first version is really for",
    category: "Startup",
    image: photo("1531403009284-440f080d1e12"),
    date: "2026-12-19",
    body: `A first version is not a small copy of the final product. It is an experiment, and its job is to answer one question: does anyone want this?
## Two famous examples
Before Zappos had a warehouse, its founder took photos of shoes in local shops and put them online. When someone ordered, he went and bought the pair. It lost money on each sale, and it proved that people would buy shoes on the internet.
Dropbox was hard to build, so the team showed a short video of how it would work. The waiting list jumped overnight.
## Write the question first
- Who exactly has this problem?
- What do they do about it today?
- What would they have to do to show us they care?
Clicking "like" is not proof. Paying, booking a time, or handing over real data is.
## Choose your failure line
Decide before you launch: "If fewer than ten out of a hundred sign up, we change the idea." Without that line, every result looks like good news.`,
    comments: [
      ["Hannah Weiss", "The failure line is the part we always skip. Doing this on Monday.", true],
      ["Carlos Mendes", "The shoe story is my favourite startup story ever.", true],
      ["Farah Naji", "How many people should we talk to before building anything?", false],
    ],
  },
  {
    title: "Your pitch deck needs ten slides, not forty",
    subTitle: "A simple order that investors can follow",
    category: "Startup",
    image: photo("1556761175-5973dc0f32e7"),
    date: "2026-12-09",
    body: `The goal of a first pitch is not to get money. It is to get a second meeting. That takes a clear story, not every detail you know.
## A simple order
- What you do, in one sentence
- The problem, and who has it
- Your solution
- Proof that people want it
- How you make money
- The size of the market
- Who else is trying
- The team
- The plan for the next year
- What you are asking for
## One idea per slide
If a slide needs a small font, it is two slides, or it belongs in the appendix.
## Practise the hard questions
Someone will ask why a bigger company cannot simply copy you. "They won't" is not an answer. "They would have to give up their main income to do it" might be.
> If your grandmother cannot repeat what you do, the first slide is not finished.
Say your number out loud before the meeting. Founders who mumble the amount they need sound as if they do not believe it either.`,
    comments: [["Aisha Bello", "Cut my deck from 31 slides to 11 after reading this. Much better.", true]],
  },
  {
    title: "Four companies that found success by changing direction",
    subTitle: "The first idea is often only the way in",
    category: "Startup",
    image: photo("1542744173-8e7e53415bb0"),
    date: "2026-11-26",
    body: `We like stories where the founder saw the future from day one. Real ones are usually messier.
## Slack was a game company
The team was building an online game called Glitch. The game closed, but the chat tool they had made for themselves was worth keeping.
## Instagram was a check-in app
It began as Burbn, an app with check-ins, plans and photos. People mostly used the photos, so the founders removed nearly everything else.
## Shopify sold snowboards
Its founders wanted to open an online snowboard shop and disliked the software available. The software they wrote turned out to be the better business.
## YouTube began with dating
An early idea was a site for video dating profiles. Users wanted to share every other kind of video instead.
## What they share
- They watched what people did, not what they said
- They kept the part that worked
- They changed while they still had money left
Changing direction is not giving up. Continuing with something nobody uses is.`,
    comments: [
      ["Jonas Lind", "I did not know that about YouTube!", true],
      ["Mei Tanaka", "Keeping the part that worked is the key sentence here.", true],
    ],
  },
  {
    title: "The talk co-founders should have before day one",
    subTitle: "Six awkward questions that save friendships",
    category: "Startup",
    image: photo("1521791136064-7986c2920216"),
    date: "2026-11-11",
    body: `Two friends, one idea and a handshake. It feels wrong to talk about what happens if it all goes badly, which is exactly why you should do it now, while you still like each other.
## Ask these out loud
- Who has the final word on product, and who on money?
- How many hours will each of us really work?
- How long can each of us live without a salary?
- What happens to your share if you leave after six months?
- Would we sell the company, and for how much?
- What would make you quit?
## Earn shares over time
A common arrangement is four years, with nothing earned in the first twelve months. If someone leaves early, they do not take half the company with them.
## Write it down
A shared page with clear answers is a good start. Then ask a lawyer to turn it into a proper agreement. It is far cheaper than an argument later.
If one of these questions makes the room go quiet, you have found the one you most needed to ask.`,
    comments: [["Rania Fouad", "We lost a great company over question four. Please listen to this advice.", true]],
  },
  {
    title: "Five numbers every young company should watch",
    subTitle: "And one popular number you can ignore",
    category: "Startup",
    image: photo("1460925895917-afdab827c52f"),
    date: "2026-10-21",
    body: `Dashboards grow until nobody reads them. In the first years, five numbers tell you most of what you need.
## The five
- **Months of money left.** Cash in the bank divided by what you lose each month.
- **Active customers.** People who used it this week, not everyone who ever signed up.
- **Customers who stay.** Of the people who joined in January, how many are still here in June?
- **Cost to win a customer.** All marketing and sales spending divided by new customers.
- **What a customer brings in.** Income per customer, minus the cost of serving them.
## The one to ignore
Total sign-ups can only go up, even while the business is falling apart. It looks wonderful on a chart and tells you nothing.
## Look at them together
Winning customers cheaply is no use if they leave in a month. A leaking bucket does not need more water. It needs a repair.
Pick one day a week, look at all five for ten minutes, and write one sentence about what changed.`,
    comments: [
      ["Victor Hugo Lima", "Printed the list and put it on our wall.", true],
      ["Sara Lindqvist", "Could you share an example spreadsheet?", false],
    ],
  },
  {
    title: "Hiring your first five people",
    subTitle: "Early hires shape everything that comes after",
    category: "Startup",
    image: photo("1522071820081-009f0129c71c"),
    date: "2026-09-30",
    published: false,
    body: `In a team of five, each new person is a fifth of the company. They set the pace, the manners and the standard for everyone who follows.
## Hire for the work in front of you
A famous name from a large company may never have worked without a big team around them. Look for people who have built something with very little.
## Give a small, paid task
An interview shows how someone talks. Half a day of real work shows how they think, ask questions and handle feedback. Pay for that time.
## Be honest about the job
- The salary, and what the shares might and might not be worth
- How many months of money you have
- What is not working yet
The right people are not scared by this. They are scared by finding out later.
## Decide slowly, act quickly
Take your time before you say yes. If it is clearly not working after two months, say so kindly and early. Waiting is not kinder to anyone.`,
    comments: [],
  },

  // ── Lifestyle ──
  {
    title: "A calmer evening for better sleep",
    subTitle: "What to change in the two hours before bed",
    category: "Lifestyle",
    image: photo("1541781774459-bb2af2f05b55"),
    date: "2026-10-28",
    body: `You cannot force yourself to sleep. You can only make it easy, and most of that work happens before you lie down.
## Keep one time fixed
If you change only one thing, wake up at the same time every day, weekends included. Your body learns the pattern, and falling asleep gets easier by itself.
## Make the room boring
- Cool, around 18°C if you can
- Dark enough that you cannot read
- Quiet, or with one steady sound such as a fan
## Watch the afternoon coffee
Caffeine leaves the body slowly. About half of it can still be there five or six hours later, so a cup at four in the afternoon is partly awake with you at ten.
## If you are still awake
After about twenty minutes, get up. Sit somewhere dim and read something dull until you feel sleepy. Lying there and worrying teaches your brain that bed is a place for worrying.
If poor sleep lasts for weeks, talk to a doctor. It is common, and there is good help for it.`,
    comments: [
      ["Ingrid Moen", "Same wake-up time for three weeks now. It really works.", true],
      ["Peter Novak", "The cat in the photo has it all figured out.", true],
      ["Layla Mansour", "What about short naps in the afternoon?", false],
    ],
  },
  {
    title: "The case for taking the stairs",
    subTitle: "Exercise that fits inside a normal day",
    category: "Lifestyle",
    image: photo("1476480862126-209bfaa8edc8"),
    date: "2026-12-12",
    body: `The best exercise plan is the one you are still doing in March. For many people that is not a gym. It is a slightly harder version of the day they already have.
## Small things that add up
- Stairs for anything under four floors
- Getting off the bus one stop early
- Walking during phone calls
- Carrying the shopping instead of pushing it
## How much is enough?
The World Health Organization suggests at least 150 minutes of moderate activity a week for adults. That is a brisk walk of a little over twenty minutes a day. "Moderate" means you can talk, but not sing.
## Make it hard to forget
Attach it to something you already do. After lunch, walk around the block. After brushing your teeth, ten squats. A habit with a place to live survives much longer than a promise.
## Start embarrassingly small
Five minutes counts. The first goal is not to get fit. It is to become a person who goes out every day.
If you have a health condition, check with your doctor before you start something new.`,
    comments: [["Kwame Asante", "Fourth floor every day since October. My knees complained for one week, then stopped.", true]],
  },
  {
    title: "How to read more books without finding more time",
    subTitle: "Swap a few minutes, and quit the boring ones",
    category: "Lifestyle",
    image: photo("1481627834876-b7833e8f5570"),
    date: "2026-11-30",
    body: `People who read a lot do not have longer days. They have a book nearby in the moments when the rest of us reach for a phone.
## The twenty-page rule
Twenty pages a day takes most people about half an hour. Over a year that is more than seven thousand pages, or roughly twenty-four books of three hundred pages.
## Quit without guilt
Give a book fifty pages. If you are avoiding it, stop. A dull book does not only waste its own hours, it blocks the good one waiting behind it.
## Keep two going
- One that asks something of you, for the morning
- One that is pure pleasure, for the evening
## Put it where your phone was
Leave the book on your pillow and the charger in the kitchen. You will be surprised how often the closest thing wins.
> You do not need more discipline. You need a shorter reach.
Your library card is still one of the best deals in any city, and many libraries lend e-books and audiobooks too.`,
    comments: [
      ["Beatriz Costa", "Permission to quit books is what I needed!", true],
      ["Ahmed Tarek", "Charger in the kitchen is genius. Two books finished this month.", true],
    ],
  },
  {
    title: "Learn five dinners and stop ordering in",
    subTitle: "A tiny menu beats a shelf of cookbooks",
    category: "Lifestyle",
    image: photo("1556909114-f6e7ad7d3136"),
    date: "2026-11-15",
    body: `Cooking is not what makes weeknights hard. Deciding is. If you know five dinners by heart, the deciding is already done.
## Choose one of each
- A pasta, such as tomato, garlic and olive oil
- A tray of vegetables and chicken or chickpeas in the oven
- A soup that is even better the next day
- A fried rice that uses up leftovers
- An egg dish for the nights when nothing is left
## Cook once, eat twice
Double the soup and freeze half. In one month you will have a small shop of your own meals waiting for bad days.
## Three things that fix most food
Taste before you serve. If it is flat, add salt. If it is heavy, add lemon or vinegar. If it is thin, let it cook a little longer without a lid.
## Bring in company
One person chops, one person stirs. It is half the work, and it is the best conversation you will have all day.
When the five become boring, change one. In a year you will know twelve.`,
    comments: [
      ["Giulia Ferri", "As an Italian I approve of the pasta being first.", true],
      ["Noah Schmidt", "The salt, lemon, time trick fixed my lentil soup tonight.", true],
    ],
  },
  {
    title: "Pack one bag: a week away with less",
    subTitle: "A simple list that works for most trips",
    category: "Lifestyle",
    image: photo("1488646953014-85cb44e25828"),
    date: "2026-10-16",
    body: `Nobody has ever come home and wished they had carried more. One small bag means no waiting at the airport, no lost luggage and free hands on the stairs.
## The list
- Four tops and two bottoms that all match each other
- Five sets of underwear and socks
- One warm layer and one light rain jacket
- One pair of shoes on your feet, one light pair in the bag
- Chargers, medicine and documents in one small pouch
## Wear the heavy things
Boots and jacket go on you, not in the bag. You will be cold on the plane anyway.
## Plan to wash
A little soap in the sink on the third evening does the work of four extra shirts.
## The night-before test
Pack everything, then walk around the block with it. If it is annoying after ten minutes at home, imagine it after two hours in the sun. Take three things out.
Leave a small empty space. You will find something to bring back.`,
    comments: [["Chloe Dubois", "The walk around the block test is so clever. I removed two pairs of shoes.", true]],
  },
  {
    title: "Why an hour among trees feels so good",
    subTitle: "You do not need a mountain, only a park",
    category: "Lifestyle",
    image: photo("1441974231531-c6227db76b6e"),
    date: "2026-09-24",
    body: `In Japan there is a name for it: shinrin-yoku, or "forest bathing". It has nothing to do with water. It simply means spending slow, quiet time among trees.
## What it does
Studies have linked time in nature with lower stress and a better mood. Scientists still discuss exactly why. It may be the quiet, the movement, the light, or a rest from screens. Probably it is a little of each.
## How to do it badly
Taking forty photos, counting your steps and answering messages. You were in the forest, but your head stayed at the office.
## How to do it well
- Put the phone on silent, at the bottom of the bag
- Walk at half your normal speed
- Stop often, and name five things you can hear
- Sit down somewhere for ten minutes with no plan
## No forest? No problem
A city park, a river path or one good tree will do. Regular and close beats rare and perfect.
Go in the rain at least once. It smells better, and you will have the whole place to yourself.`,
    comments: [
      ["Sofia Marin", "Tried the five sounds idea with my kids. They found nine.", true],
      ["Hugo Petit", "Rainy walks are the best walks.", false],
    ],
  },

  // ── Finance ──
  {
    title: "Compound interest: why early beats big",
    subTitle: "The same 200 a month, with ten years between them",
    category: "Finance",
    image: photo("1579621970563-ebec7560ff3e"),
    date: "2026-12-20",
    body: `Interest is money your savings earn. Compound interest is when those earnings start to earn as well. It is slow and boring for years, and then it is not.
## Two savers
Mona puts away 200 a month for thirty years. Karl does the same, but starts ten years later. Imagine both earn 5% a year.
- Mona pays in 72,000 and ends with about 166,000
- Karl pays in 48,000 and ends with about 82,000
Mona paid in only half as much again, and finished with twice as much. The difference is time.
## A trick for your head
Divide 72 by the yearly rate to see roughly how long money takes to double. At 6%, that is twelve years. At 3%, twenty-four.
## It works against you too
Debt compounds in exactly the same way. A card that charges 20% can double what you owe in under four years if you pay nothing.
## Be realistic
Real returns go up and down, and rising prices eat a part of them. The lesson still holds: a small amount now is worth more than a large plan later.
This is general information, not personal financial advice.`,
    comments: [
      ["Karim Lotfy", "The two savers example finally made this clear to me.", true],
      ["Emily Carter", "Wish I had read this at twenty. Showing it to my son tonight.", true],
      ["Ivan Petrov", "Can you do the same example with inflation included?", false],
    ],
  },
  {
    title: "A budget you can keep: the 50/30/20 idea",
    subTitle: "Three groups instead of thirty categories",
    category: "Finance",
    image: photo("1554224155-6726b3ff858f"),
    date: "2026-12-07",
    body: `Most budgets fail because they are too detailed. Nobody wants to decide whether shampoo is "health" or "home" on a Tuesday night.
## Three groups
- **50% for needs.** Rent, food, transport, bills
- **30% for wants.** Eating out, hobbies, trips
- **20% for later.** Savings and paying off debt
Use the money that really reaches your account, after tax.
## An example
If you take home 2,400 a month, that is 1,200 for needs, 720 for wants and 480 for later.
## If your rent breaks the rule
In expensive cities, needs may take 60% or more. That does not make the idea useless. Keep the three groups and change the numbers. Even 5% for later is a start.
## Move the money first
Send the "later" part to another account on payday, automatically. What you do not see, you do not spend.
Check it once a month for fifteen minutes. A simple budget you look at is worth more than a perfect one you avoid.
This is general information, not personal financial advice.`,
    comments: [["Olivia Brown", "Moving the money on payday is the only thing that has ever worked for me.", true]],
  },
  {
    title: "What to do when the market falls",
    subTitle: "Mostly nothing, and that is harder than it sounds",
    category: "Finance",
    image: photo("1611974789855-9c2a0a7236a3"),
    date: "2026-11-22",
    body: `Red numbers feel like an emergency. For someone saving for many years, a falling market is closer to bad weather: unpleasant, normal, and certain to happen again.
## Falls are part of the deal
Share prices have dropped sharply many times. Broad markets have often recovered, but sometimes it took years, and single companies do not always come back.
## Ask when you need the money
- In a year or two? It probably should not be in shares at all.
- In twenty years? Today's price matters much less than it feels.
## Three mistakes to avoid
- Selling everything on the worst day
- Checking the price every hour
- Borrowing to "buy the dip"
## Decide in calm weather
Write down your plan while things are quiet: what you own, why, and what would make you change it. When the bad week comes, read the page before you touch anything.
> The plan you made on a calm day is smarter than the one you make in a panic.
This is general information, not personal financial advice. If you are unsure, speak to a licensed adviser.`,
    comments: [
      ["Mateo Ruiz", "I sold on the worst day once. Never again. Good article.", true],
      ["Julia Hoffmann", "I deleted the app from my phone and I sleep better.", true],
    ],
  },
  {
    title: "Rent or buy? The costs people forget",
    subTitle: "A mortgage payment is only the beginning",
    category: "Finance",
    image: photo("1560518883-ce09059eeffa"),
    date: "2026-11-05",
    body: `"Rent is money thrown away" is one of the most repeated lines about money, and one of the least careful. Owners throw money away too. It just has other names.
## What owners pay that never comes back
- Interest on the loan
- Taxes and insurance
- Repairs, from taps to roofs
- Fees when buying, and again when selling
Many people set aside around 1% of the home's value each year for repairs. Some years cost nothing. Then the boiler breaks.
## What renters give up
Prices can rise, a landlord can sell, and you may not be allowed to paint the kitchen green. Being able to stay has real value, even if it is not on a spreadsheet.
## The question that decides it
How long will you stay? Buying and selling fees are high, so moving again within a few years often makes renting cheaper. The longer you stay, the better buying tends to look.
## Before you sign
Compare the full cost of each for the same home, in the same area. Not rent against mortgage, but everything against everything.
This is general information, not personal financial advice.`,
    comments: [["Nour El-Sayed", "The boiler broke in my first month. This article is painfully accurate.", true]],
  },
  {
    title: "The real price of a minimum card payment",
    subTitle: "How 2,000 can quietly become 3,300",
    category: "Finance",
    image: photo("1563013544-824ae1b704d3"),
    date: "2026-10-13",
    body: `A credit card statement shows a friendly small number: the minimum. It is the most expensive option on the page.
## The same debt, two ways
Imagine you owe 2,000 at 20% interest a year and stop using the card.
- Pay 50 a month, and it takes about five and a half years. You pay around 1,300 in interest.
- Pay 100 a month, and it takes about two years. You pay around 450.
Doubling the payment cuts the interest by about two thirds.
## Two ways out of several debts
- **Highest rate first.** Costs the least in total.
- **Smallest debt first.** Gives you a quick win, which helps many people continue.
Both work. The best is the one you will finish.
## Use the card without the cost
On most cards you pay no interest on purchases if you clear the full balance each month. Set that up automatically, and the card becomes a tool instead of a loan.
If the payments already feel impossible, call the bank early. Many have plans for this, and free debt advice exists in many countries.
This is general information, not personal financial advice.`,
    comments: [
      ["Leila Benali", "Seeing the two numbers side by side is shocking.", true],
      ["Adam Kowalski", "Smallest first got me out of three cards in a year.", false],
    ],
  },
  {
    title: "How to spend less on money when you travel",
    subTitle: "Exchange desks, card fees and one button to refuse",
    category: "Finance",
    image: photo("1580519542036-c47de6196ba5"),
    date: "2026-09-18",
    published: false,
    body: `Changing money is a business, and "zero commission" does not mean free. The cost is usually hidden in the rate.
## Know the real rate
Search for the rate before you go. If the desk offers something 8% worse, that is the fee, whatever the sign says.
## Refuse to pay in your own currency
A shop or cash machine abroad may ask whether you want to pay in your home currency. It sounds helpful. The machine then picks the exchange rate, and it is rarely a good one. Choose the local currency.
## A simple plan
- One card with no foreign fees for most things
- A second card kept in a different bag
- A little local cash for buses, markets and tips
## At the cash machine
Take out one larger amount instead of five small ones, because the fee is often charged each time. Use machines at real banks and cover your hand when you type the code.
Airport desks usually have the worst rates in the city. If you need cash there, change only enough for the ride into town.`,
    comments: [],
  },
];
