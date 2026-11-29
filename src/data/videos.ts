import type { Video } from '@/types'

/**
 * Every video on the site lives here. The Videography section renders whatever is in this
 * list, in this order, so adding a video is just adding an object. Nothing else to edit.
 *
 * HOW TO ADD A VIDEO
 *   1. On TikTok, open the video and choose Share, then Embed. You get a block of code that
 *      starts <iframe ... src="https://www.tiktok.com/player/v1/1234567890123456789?...".
 *   2. Copy the address inside src="..." and paste it as `tiktokUrl` below. Pasting all of it,
 *      question mark and everything after it included, is fine. Only the number matters.
 *   3. Give it a unique `id`, a `title` and a `category`.
 *   4. Optional: a `description` (shown under the phone while the video plays) and a `thumbnail` (an image in
 *      public/images/videos/, e.g. '/images/videos/market-day.jpg'). Without a thumbnail a
 *      temporary placeholder image is used.
 *
 * `tiktokUrl` also accepts a normal video address (https://www.tiktok.com/@username/video/<id>),
 * which also adds a "Watch on TikTok" link under the phone while the video plays, or just the numeric id.
 * Short share links (vm.tiktok.com/...) do not work here: open one in a browser and copy the long address it
 * turns into (https://www.tiktok.com/@username/video/<id>), and paste that instead.
 *
 * Example entry:
 *   {
 *     id: 'market-day',
 *     title: 'Market Day',
 *     category: 'Documentary',
 *     tiktokUrl: 'https://www.tiktok.com/player/v1/1234567890123456789',
 *     description: 'One or two sentences about the film.',
 *     thumbnail: '/images/videos/market-day.jpg',
 *   },
 *
 * Entries with an unreadable link or a repeated id are skipped, and a warning explaining why
 * appears in the browser console while developing.
 */
export const videos: Video[] = [
  {
    id: 'khibra-farm-vlog',
    title: 'Little Vlog for KHIBRA Farm',
    category: 'Farm Vlog',
    tiktokUrl: 'https://www.tiktok.com/player/v1/7628983197920955656',
  },
  {
    id: 'khibra-services',
    title: 'KHIBRA Services',
    category: 'Agribusiness',
    tiktokUrl: 'https://www.tiktok.com/player/v1/7630085321610366215',
    description: 'Consultancy, production and internship programs for agriculture students.',
  },
  {
    id: 'farming-complete-system',
    title: 'Farming Is a Complete System',
    category: 'Education',
    tiktokUrl: 'https://www.tiktok.com/player/v1/7631521386401402130',
    description:
      'It starts with understanding your land, your soil and your water, then moves into planning, choosing the right seeds and consistent care.',
  },
  {
    id: 'knowing-the-unknown-1',
    title: 'Knowing the Unknown I',
    category: 'Farm Life',
    tiktokUrl: 'https://www.tiktok.com/player/v1/7632706672460303634',
  },
  {
    id: 'knowing-the-unknown-2',
    title: 'Knowing the Unknown II',
    category: 'Farm Life',
    tiktokUrl: 'https://www.tiktok.com/player/v1/7632709295427112199',
  },
  {
    id: 'knowing-the-unknown-3',
    title: 'Knowing the Unknown III',
    category: 'Farm Life',
    tiktokUrl: 'https://www.tiktok.com/player/v1/7635596515372748040',
  },
  {
    id: 'where-it-started',
    title: 'Where It Started vs. How It Ended',
    category: 'Harvest',
    tiktokUrl: 'https://www.tiktok.com/player/v1/7652299399137185042',
    description: 'Nothing feels better than harvesting what you planted.',
  },
  {
    id: 'vision-creative-1',
    title: 'Vision Creative Agency',
    category: 'Agency Work',
    tiktokUrl: 'https://www.tiktok.com/@visioncreativeagency/video/7550236845464964408',
  },
  {
    id: 'vision-creative-2',
    title: 'Vision Creative Agency',
    category: 'Agency Work',
    tiktokUrl: 'https://www.tiktok.com/@visioncreativeagency/video/7553577043481333003',
  },
  {
    id: 'vision-creative-3',
    title: 'Vision Creative Agency',
    category: 'Agency Work',
    tiktokUrl: 'https://www.tiktok.com/@visioncreativeagency/video/7544266347182656773',
  },
  {
    id: 'vision-creative-4',
    title: 'Vision Creative Agency',
    category: 'Agency Work',
    tiktokUrl: 'https://www.tiktok.com/@visioncreativeagency/video/7542392867176582456',
  },
  {
    id: 'vision-creative-5',
    title: 'Vision Creative Agency',
    category: 'Agency Work',
    tiktokUrl: 'https://www.tiktok.com/@visioncreativeagency/video/7534040935034866950',
  },
  {
    id: 'vision-creative-6',
    title: 'Vision Creative Agency',
    category: 'Agency Work',
    tiktokUrl: 'https://www.tiktok.com/@visioncreativeagency/video/7552872901116955916',
  },
  {
    id: 'alijirde-hotel',
    title: 'Alijirde Hotel',
    category: 'Hospitality',
    tiktokUrl: 'https://www.tiktok.com/@alijirdehotel/video/7561035743343234315',
  },
]
