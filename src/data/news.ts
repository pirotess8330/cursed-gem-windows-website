export interface NewsItem {
  slug: string;
  title: string;
  date: string;
  summary: string;
  paragraphs: string[];
}
// Add only owner-approved, public announcements. No fictional launch history.
export const news: NewsItem[] = [];
