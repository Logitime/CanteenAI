
export const locations = [
  "Mall of Metaphor",
  "Downtown Data District",
  "Airport A/B Testing",
];

export type Audience = {
  label: string;
  ageGroup: string;
  gender: "Male" | "Female" | "Any";
};

export const audiences: Audience[] = [
  { label: "Young Adults (M)", ageGroup: "18-24", gender: "Male" },
  { label: "Young Adults (F)", ageGroup: "18-24", gender: "Female" },
  { label: "Adults (M)", ageGroup: "25-34", gender: "Male" },
  { label: "Adults (F)", ageGroup: "25-34", gender: "Female" },
  { label: "Middle-Aged (M)", ageGroup: "35-54", gender: "Male" },
  { label: "Middle-Aged (F)", ageGroup: "35-54", gender: "Female" },
  { label: "Seniors", ageGroup: "55+", gender: "Any" },
];

export type VideoContent = {
  id: string;
  productName: string;
  productDescription: string;
  videoUrl: string;
  target: {
    ageGroup: string;
    gender: "Male" | "Female" | "Any";
  };
};

export const videoData: VideoContent[] = [
  {
    id: "vid1",
    productName: "Quantum Sneakers",
    productDescription: "Experience the next leap in footwear technology.",
    videoUrl:
      "https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/360/Big_Buck_Bunny_360_10s_1MB.mp4",
    target: { ageGroup: "18-24", gender: "Any" },
  },
  {
    id: "vid2",
    productName: "Chrono-Watch X",
    productDescription: "Timeless design meets future-proof features.",
    videoUrl:
      "https://test-videos.co.uk/vids/elephantsdream/mp4/h264/360/Elephants_Dream_360_10s_2MB.mp4",
    target: { ageGroup: "25-34", gender: "Male" },
  },
  {
    id: "vid3",
    productName: "Aura Skincare",
    productDescription: "Radiate confidence with our organic skincare line.",
    videoUrl:
      "https://test-videos.co.uk/vids/sintel/mp4/h264/360/Sintel_360_10s_2MB.mp4",
    target: { ageGroup: "25-34", gender: "Female" },
  },
  {
    id: "vid4",
    productName: "Zenith Home System",
    productDescription: "Your smart home, simplified and secured.",
    videoUrl:
      "https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/360/Big_Buck_Bunny_360_10s_1MB.mp4",
    target: { ageGroup: "35-54", gender: "Any" },
  },
  {
    id: "vid5",
    productName: "Globetrotter Luggage",
    productDescription: "Durable, lightweight, and ready for any adventure.",
    videoUrl:
      "https://test-videos.co.uk/vids/elephantsdream/mp4/h264/360/Elephants_Dream_360_10s_2MB.mp4",
    target: { ageGroup: "55+", gender: "Any" },
  },
];

export const defaultVideo = {
  id: "vid_default",
  productName: "Welcome to our Store!",
  productDescription: "Discover amazing products and offers.",
  videoUrl:
    "https://test-videos.co.uk/vids/sintel/mp4/h264/360/Sintel_360_10s_2MB.mp4",
  target: { ageGroup: "Any", gender: "Any" },
};

const generateEngagementData = () => {
    const data = [];
    const now = new Date();
    now.setMinutes(0, 0, 0);

    for (let i = 60; i >= 0; i -= 5) {
        const time = new Date(now.getTime() - i * 60 * 1000);
        data.push({
            time: `${time.getHours()}:${String(time.getMinutes()).padStart(2, '0')}`,
            "18-24": Math.floor(Math.random() * 20) + 10,
            "25-34": Math.floor(Math.random() * 30) + 15,
            "35-54": Math.floor(Math.random() * 25) + 20,
            "55+": Math.floor(Math.random() * 15) + 5,
        });
    }
    return data;
}

const generateVideoPerformanceData = () => {
    return videoData.map(video => ({
        name: video.productName.split(' ')[0],
        "18-24": Math.floor(Math.random() * 50) + 10,
        "25-34": Math.floor(Math.random() * 80) + 20,
        "35-54": Math.floor(Math.random() * 60) + 15,
        "55+": Math.floor(Math.random() * 40) + 5,
    }));
}

const generateAudienceBreakdown = () => {
    const ageGroups = ["18-24", "25-34", "35-54", "55+"];
    const genders = ["Male", "Female"];
    const breakdown = [];
    for (const ageGroup of ageGroups) {
        for (const gender of genders) {
            breakdown.push({
                ageGroup,
                gender,
                count: Math.floor(Math.random() * 50) + 10
            });
        }
    }
    return breakdown;
}


export const generateAnalyticsData = () => ({
  "Mall of Metaphor": {
    dwellTime: [
      { age: "18-24", Male: 35, Female: 42 },
      { age: "25-34", Male: 51, Female: 58 },
      { age: "35-54", Male: 45, Female: 49 },
      { age: "55+", Male: 30, Female: 32 },
    ],
    demographics: [
      { gender: "Male", count: 45, fill: "var(--color-male)" },
      { gender: "Female", count: 55, fill: "var(--color-female)" },
    ],
    sentiment: [
        { name: 'Positive', value: 75, fill: 'hsl(var(--chart-2))' },
        { name: 'Neutral', value: 15, fill: 'hsl(var(--chart-5))' },
        { name: 'Negative', value: 10, fill: 'hsl(var(--chart-1))' },
    ],
    engagementTrend: generateEngagementData(),
    videoPerformance: generateVideoPerformanceData(),
    audienceBreakdown: generateAudienceBreakdown(),
  },
  "Downtown Data District": {
    dwellTime: [
      { age: "18-24", Male: 45, Female: 48 },
      { age: "25-34", Male: 62, Female: 65 },
      { age: "35-54", Male: 50, Female: 52 },
      { age: "55+", Male: 25, Female: 28 },
    ],
    demographics: [
      { gender: "Male", count: 52, fill: "var(--color-male)" },
      { gender: "Female", count: 48, fill: "var(--color-female)" },
    ],
    sentiment: [
        { name: 'Positive', value: 65, fill: 'hsl(var(--chart-2))' },
        { name: 'Neutral', value: 25, fill: 'hsl(var(--chart-5))' },
        { name: 'Negative', value: 10, fill: 'hsl(var(--chart-1))' },
    ],
    engagementTrend: generateEngagementData(),
    videoPerformance: generateVideoPerformanceData(),
    audienceBreakdown: generateAudienceBreakdown(),
  },
  "Airport A/B Testing": {
    dwellTime: [
      { age: "18-24", Male: 28, Female: 31 },
      { age: "25-34", Male: 40, Female: 45 },
      { age: "35-54", Male: 55, Female: 60 },
      { age: "55+", Male: 38, Female: 41 },
    ],
    demographics: [
      { gender: "Male", count: 48, fill: "var(--color-male)" },
      { gender: "Female", count: 52, fill: "var(--color-female)" },
    ],
    sentiment: [
        { name: 'Positive', value: 55, fill: 'hsl(var(--chart-2))' },
        { name: 'Neutral', value: 20, fill: 'hsl(var(--chart-5))' },
        { name: 'Negative', value: 25, fill: 'hsl(var(--chart-1))' },
    ],
    engagementTrend: generateEngagementData(),
    videoPerformance: generateVideoPerformanceData(),
    audienceBreakdown: generateAudienceBreakdown(),
  },
});
