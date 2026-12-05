export type Category = {
  id: string;
  title: string;
  description: string;
  colour: string;
  soft: string;
  ink: "light" | "dark";
};

export type Tool = {
  category: string;
  slug: string;
  title: string;
  description: string;
  keywords: string[];
  popular?: number;
};

export const categories: Category[] = [
  { id: "photos", title: "Photos and images", description: "Shrink, crop and tidy up pictures before you send them.", colour: "#D81B60", soft: "#FFE4EE", ink: "light" },
  { id: "pdf", title: "PDF", description: "Join, split, rotate and tidy up documents.", colour: "#C44900", soft: "#FFE8D6", ink: "light" },
  { id: "text", title: "Text and writing", description: "Count, tidy and hear your words.", colour: "#1565C0", soft: "#E7F0FF", ink: "light" },
  { id: "money", title: "Money and maths", description: "Pounds, percentages, VAT and take-home pay.", colour: "#0E7C4A", soft: "#E5F6EC", ink: "light" },
  { id: "convert", title: "Converters", description: "Metric first, with the UK units you still meet.", colour: "#5E35B1", soft: "#F1EAFF", ink: "light" },
  { id: "everyday", title: "Everyday utilities", description: "Timers, passwords, QR codes, dates and decisions.", colour: "#007C91", soft: "#E5F7F8", ink: "light" },
  { id: "design", title: "Design and colour", description: "Colours, contrast and sizes for anything you’re making.", colour: "#E6A100", soft: "#FFF6D8", ink: "dark" },
  { id: "social", title: "Social media", description: "The right post size, and room left in the caption.", colour: "#283593", soft: "#E8EAF8", ink: "light" },
];

export const tools: Tool[] = [
  { category: "photos", slug: "compress", title: "Compress a photo", description: "Make a picture a smaller file, ready to send.", keywords: ["jpeg", "jpg", "png", "smaller", "reduce", "file size", "optimise", "email", "whatsapp"], popular: 1 },
  { category: "photos", slug: "resize", title: "Resize a photo", description: "Change the width and height, including a UK passport size.", keywords: ["pixels", "scale", "passport", "dimensions", "35mm", "photo size"] },
  { category: "photos", slug: "crop", title: "Crop a photo", description: "Cut a photo down to the part you want.", keywords: ["trim", "cut", "square", "aspect", "passport"] },
  { category: "photos", slug: "convert", title: "Convert a photo", description: "Turn a photo into JPEG, PNG or WebP.", keywords: ["jpg", "jpeg", "png", "webp", "format"] },
  { category: "photos", slug: "rotate", title: "Rotate or flip", description: "Turn a photo, or flip it like a mirror.", keywords: ["flip", "mirror", "sideways", "orientation"] },
  { category: "photos", slug: "border", title: "Add a border", description: "Put a coloured frame around a picture.", keywords: ["frame", "outline", "colour", "color", "margin"] },
  { category: "photos", slug: "corners", title: "Round the corners", description: "Soften the corners so a picture looks like a sticker.", keywords: ["rounded", "radius", "smooth"] },
  { category: "photos", slug: "black-and-white", title: "Black and white", description: "Turn a colour photo into black and white.", keywords: ["greyscale", "grayscale", "mono", "grey", "gray"] },
  { category: "photos", slug: "strip-data", title: "Remove photo data", description: "Strip hidden location, camera and date details before you share.", keywords: ["exif", "gps", "privacy", "metadata", "location"] },
  { category: "photos", slug: "caption", title: "Add a caption", description: "Write a line of text across a photo.", keywords: ["meme", "label", "title", "words"] },
  { category: "pdf", slug: "merge", title: "Merge PDFs", description: "Join several PDFs into one file, in the order you choose.", keywords: ["combine", "join", "together"], popular: 2 },
  { category: "pdf", slug: "split", title: "Split a PDF", description: "Save each page as its own PDF, zipped up for you.", keywords: ["separate", "pages", "divide"] },
  { category: "pdf", slug: "rotate", title: "Rotate PDF pages", description: "Turn every page the right way up.", keywords: ["sideways", "landscape", "portrait"] },
  { category: "pdf", slug: "extract", title: "Extract pages", description: "Pull out the pages you name and save them as a new PDF.", keywords: ["select pages", "range", "remove pages"] },
  { category: "pdf", slug: "images-to-pdf", title: "Photos to PDF", description: "Turn pictures into an A4 PDF, one photo per page.", keywords: ["jpg to pdf", "photo to pdf", "scan"] },
  { category: "pdf", slug: "to-image", title: "PDF page to image", description: "Save one page of a PDF as a PNG picture.", keywords: ["pdf to jpg", "png", "export"] },
  { category: "pdf", slug: "page-numbers", title: "Number the pages", description: "Add a page number at the bottom of every page.", keywords: ["numbering", "footer", "paginate"] },
  { category: "pdf", slug: "watermark", title: "Watermark a PDF", description: "Stamp faint words, such as DRAFT, across every page.", keywords: ["stamp", "confidential", "draft"] },
  { category: "text", slug: "word-count", title: "Word count", description: "Count words, characters, sentences and paragraphs.", keywords: ["characters", "letters", "essay", "length"], popular: 3 },
  { category: "text", slug: "change-case", title: "Change case", description: "Switch between lower case, UPPER CASE and Title Case.", keywords: ["capitalise", "capitalize", "uppercase", "lowercase"] },
  { category: "text", slug: "find-replace", title: "Find and replace", description: "Swap one word or phrase for another, everywhere it appears.", keywords: ["substitute", "search", "change words"] },
  { category: "text", slug: "tidy", title: "Tidy up text", description: "Clear extra spaces and messy line breaks.", keywords: ["trim", "whitespace", "clean", "spaces"] },
  { category: "text", slug: "sort-lines", title: "Sort a list", description: "Put lines in alphabetical order, or shuffle them.", keywords: ["alphabet", "a-z", "list", "order"] },
  { category: "text", slug: "reading-time", title: "Reading time", description: "See how long something takes to read or to say aloud.", keywords: ["minutes", "wpm", "speech"] },
  { category: "text", slug: "read-aloud", title: "Read aloud", description: "Hear your words in a British voice, when your phone has one.", keywords: ["speech", "tts", "listen", "speak", "voice"] },
  { category: "text", slug: "remove-duplicates", title: "Remove duplicate lines", description: "Keep the first copy of each line and drop the repeats.", keywords: ["unique", "dedupe", "duplicates"] },
  { category: "money", slug: "vat", title: "VAT calculator", description: "Add or remove UK VAT at 20%, 5% or 0%.", keywords: ["tax", "20%", "net", "gross", "price"], popular: 4 },
  { category: "money", slug: "take-home", title: "Take-home pay", description: "Estimate monthly pay after income tax and National Insurance.", keywords: ["salary", "wage", "payslip", "income tax", "ni", "student loan"], popular: 7 },
  { category: "money", slug: "percentage", title: "Percentages", description: "Find a percentage of an amount, or the change between two numbers.", keywords: ["percent", "%", "increase", "decrease"], popular: 8 },
  { category: "money", slug: "split-bill", title: "Split the bill", description: "Share a bill between people, with an optional tip.", keywords: ["tip", "restaurant", "divide", "people"] },
  { category: "money", slug: "discount", title: "Discount", description: "See the sale price and how much you save.", keywords: ["off", "sale", "reduction", "offer"] },
  { category: "money", slug: "unit-price", title: "Unit price", description: "Compare two products by price per 100g, per litre or per item.", keywords: ["cheaper", "supermarket", "per kg", "shopping"] },
  { category: "money", slug: "loan", title: "Loan repayment", description: "Estimate a monthly repayment from the amount, rate and years.", keywords: ["borrow", "interest", "apr", "payment"] },
  { category: "money", slug: "savings", title: "Savings growth", description: "See how savings can grow with a monthly deposit and interest.", keywords: ["compound", "interest", "isa", "future"] },
  { category: "money", slug: "wage", title: "Hourly and yearly pay", description: "Switch between hourly, weekly, monthly and yearly pay.", keywords: ["salary", "hourly", "annual", "37.5"] },
  { category: "convert", slug: "length", title: "Length", description: "Metres, centimetres, inches, feet and miles.", keywords: ["cm", "mm", "km", "inch", "foot", "yard", "metric"] },
  { category: "convert", slug: "weight", title: "Weight", description: "Kilograms, grams, stone, pounds and ounces.", keywords: ["kg", "lb", "st", "stone", "grams"] },
  { category: "convert", slug: "temperature", title: "Temperature", description: "Celsius, Fahrenheit and Kelvin.", keywords: ["celsius", "fahrenheit", "degrees", "centigrade"] },
  { category: "convert", slug: "volume", title: "Volume", description: "Millilitres, litres, UK pints, cups and spoons.", keywords: ["ml", "litre", "pint", "cooking", "tbsp", "tsp", "recipe"] },
  { category: "convert", slug: "speed", title: "Speed", description: "Kilometres per hour, miles per hour and metres per second.", keywords: ["mph", "kmh", "pace"] },
  { category: "convert", slug: "fuel", title: "Fuel economy", description: "Miles per gallon and litres per 100 kilometres.", keywords: ["mpg", "petrol", "diesel", "l/100km", "car"] },
  { category: "convert", slug: "oven", title: "Oven and gas mark", description: "Gas mark, Celsius, fan ovens and Fahrenheit.", keywords: ["gas mark", "bake", "fan", "recipe", "temperature"] },
  { category: "convert", slug: "shoe-size", title: "Shoe sizes", description: "A rough guide between UK, EU and US adult sizes.", keywords: ["shoes", "trainers", "eu", "us", "feet"] },
  { category: "everyday", slug: "qr-code", title: "QR code", description: "Make a QR code for a link, a wifi note or any short text.", keywords: ["barcode", "scan", "share", "link"], popular: 5 },
  { category: "everyday", slug: "read-qr", title: "Read a QR code", description: "Read a QR code from a picture already on your phone.", keywords: ["scan", "decode", "camera roll"] },
  { category: "everyday", slug: "password", title: "Password generator", description: "Make a strong password and copy it.", keywords: ["passphrase", "secure", "random", "login"] },
  { category: "everyday", slug: "timer", title: "Timer", description: "Count down a minute, or any time you set.", keywords: ["countdown", "alarm", "kitchen", "pomodoro", "eggs"], popular: 6 },
  { category: "everyday", slug: "stopwatch", title: "Stopwatch", description: "Time something and keep a note of each lap.", keywords: ["lap", "chronometer", "race"] },
  { category: "everyday", slug: "random-picker", title: "Pick at random", description: "Choose one name from a list, or shuffle the whole list.", keywords: ["raffle", "decision", "winner", "names"] },
  { category: "everyday", slug: "dice", title: "Dice and a coin", description: "Roll dice, or flip a coin.", keywords: ["die", "random", "d6", "heads", "tails"] },
  { category: "everyday", slug: "date-calculator", title: "Date calculator", description: "Add days to a date, or count the days between two dates.", keywords: ["calendar", "difference", "days", "add"] },
  { category: "everyday", slug: "age", title: "Age calculator", description: "Find an age in years, months and days.", keywords: ["birthday", "how old", "dob"] },
  { category: "everyday", slug: "countdown", title: "Countdown", description: "Count the days until a birthday, a trip or any date.", keywords: ["until", "days left", "event"] },
  { category: "everyday", slug: "bmi", title: "BMI calculator", description: "A rough body mass index from height and weight.", keywords: ["body mass", "health", "kg", "height"] },
  { category: "design", slug: "colour-picker", title: "Colour picker", description: "Pick a colour and copy it as HEX, RGB or HSL.", keywords: ["hex", "rgb", "hsl", "color", "palette"] },
  { category: "design", slug: "contrast", title: "Contrast checker", description: "Check whether text is easy to read on a background.", keywords: ["wcag", "accessibility", "readable", "aa"] },
  { category: "design", slug: "gradient", title: "Gradient", description: "Blend two colours and save the blend as a picture.", keywords: ["fade", "background", "blend"] },
  { category: "design", slug: "photo-colours", title: "Colours in a photo", description: "Pick out the main colours in a picture.", keywords: ["palette", "swatches", "extract"] },
  { category: "design", slug: "aspect-ratio", title: "Aspect ratio", description: "Keep the same shape when you change a width or height.", keywords: ["16:9", "4:5", "ratio", "a4", "passport"] },
  { category: "social", slug: "character-counter", title: "Character counter", description: "See how many characters you have left for a post or a text.", keywords: ["twitter", "x", "instagram", "caption", "sms", "linkedin", "tiktok", "limit"] },
  { category: "social", slug: "fit-photo", title: "Fit a photo to a post", description: "Crop or pad a picture to a size for Instagram, X, Facebook and more.", keywords: ["instagram", "story", "thumbnail", "youtube", "whatsapp", "resize"] },
  { category: "social", slug: "thread-split", title: "Split a long post", description: "Break a long post into numbered chunks that fit a character limit.", keywords: ["thread", "twitter", "x", "280"] },
];

export function toolId(tool: Tool): string {
  return `${tool.category}/${tool.slug}`;
}

export function toolPath(tool: Tool): string {
  return `/${tool.category}/${tool.slug}`;
}

export function findCategory(id: string | undefined): Category | undefined {
  return categories.find((category) => category.id === id);
}

export function findTool(category: string | undefined, slug: string | undefined): Tool | undefined {
  return tools.find((tool) => tool.category === category && tool.slug === slug);
}

export function toolsIn(category: string): Tool[] {
  return tools.filter((tool) => tool.category === category);
}

export function popularTools(): Tool[] {
  return tools.filter((tool) => tool.popular).sort((a, b) => (a.popular ?? 0) - (b.popular ?? 0));
}

export function searchTools(query: string): Tool[] {
  const words = query.toLocaleLowerCase("en-GB").trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  return tools.filter((tool) => {
    const category = findCategory(tool.category);
    const haystack = [tool.title, tool.description, tool.category, category?.title ?? "", ...tool.keywords]
      .join(" ")
      .toLocaleLowerCase("en-GB");
    return words.every((word) => haystack.includes(word));
  });
}
