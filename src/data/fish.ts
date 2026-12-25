/**
 * Fish shapes, shared by the footer animation and the personal-best drawing.
 * Each fish is 100 units long, faces right and is centred on 0,0 with its nose at x = 50.
 */
export type Species = {
  name: string;
  body: string;
  fins: string;
  tail: string;
  marks: string;
  eye: [number, number, number];
  colour: { body: string; fins: string; marks: string };
};

export const largemouth: Species = {
  name: 'Largemouth bass',
  body: 'M47.5-2C42-7 31-12.5 18-14.2C4-15.8-14-11.5-32-5L-32 5C-17 10.5-2 14.2 14 14.4C28 14.2 40 11.5 50 4.6L49 2.6L33.5 4.2Z',
  fins: 'M17-13.4L13.5-20.5L10.5-18.8L8-21.4L5-19.2L2-20.6L-1-17.8L-4-18.2L-8-12.4Z M-9.5-12.2C-10-20.5-15.5-21.8-22-16.5L-24-7.5Z M-13 10.4C-15 18.5-20.5 18.8-25.5 13.5L-26 6.6Z M13 13.6L4.5 20.8L1.5 13.4Z',
  tail: 'M-31-5C-38-7.5-43-12.5-49.5-14.5C-46.5-8-45.5-4-45.2 0C-45.5 4-46.5 8-49.5 14.5C-43 12.5-38 7.5-31 5Z',
  marks: 'M24-2.6C18-4.4 14-.6 8-2.4C2-4 -2 0-8-1.6C-14-3-19 .4-31-1L-31 1.4C-20 2.6-14 .4-8 1.8C-2 3 2 .6 8 1.8C14 3 18 .4 24 1.4Z',
  eye: [36.5, -4.6, 1.7],
  colour: { body: '#4f8a5b', fins: '#3b6d49', marks: '#1d4433' },
};

export const perch: Species = {
  name: 'Yellow perch',
  body: 'M50 .4C42-5 31-11.4 18-12.4C2-13.4-15-8.4-33-3.4L-33 3.4C-15 8.2 2 11.2 16 10.8C30 10.2 42 6.4 50 .4Z',
  fins: 'M21-11.6C18-21.5 10-22 2-16.8L-4.5-10.8Z M-8-9.8C-9-17.6-14.5-17.8-19.5-13.4L-23-6.2Z M-10 8.6C-12 15.4-17 15.6-21 11.2L-22 6.2Z M14 10.4L6 17.2L3.5 10.6Z',
  tail: 'M-32-3.6C-39-6-44-10.5-50-12.5C-47-6-45.4-3-44.8 0C-45.4 3-47 6-50 12.5C-44 10.5-39 6-32 3.6Z',
  marks: 'M24-11.8L18.5-12.3L20.5 3Z M13-12.6L7-12.6L9.5 5Z M2-11.8L-4-10.8L-.8 5Z M-9-9.6L-14.5-8.4L-11.6 4Z M-19-7L-24-5.8L-21.6 3Z',
  eye: [38.5, -2.6, 1.9],
  colour: { body: '#b39a3d', fins: '#c97a2e', marks: '#4d5228' },
};

export const bluegill: Species = {
  name: 'Bluegill',
  body: 'M50 1.4C43-6 33-20 14-22.4C-5-23.6-20-14.4-32-5.6L-32 5.6C-20 14.6-5 23 12 22C31 20.4 43 9.6 50 1.4Z',
  fins: 'M23-19.6L18-28.5L13-28L8-30.5L3-29L-2-30.8C-12-32.4-20-28-26-18L-27-8Z M0 21C-5 30.5-18 30-25 19.6L-27 8Z M18 20.4L6 30.5L4 21Z',
  tail: 'M-31-5.6C-38-8.5-43-13-49.5-14.5C-46.8-8-45.8-4-45.5 0C-45.8 4-46.8 8-49.5 14.5C-43 13-38 8.5-31 5.6Z',
  marks: 'M24.5-3.4C24.5-6.4 19-8 16.5-5.2C14.6-2.6 17 .8 20 .8C22.6.8 24.5-1 24.5-3.4Z',
  eye: [37.5, -4, 2.6],
  colour: { body: '#3f8fa8', fins: '#2d6d85', marks: '#0c2830' },
};
