/**
 * eCukai survey lucky draw (poster: "Menangi sesi percuma bersama ejen cukai
 * berlesen"). Shared by the popup and the home-page section so the link and
 * end date only live in one place.
 */
export const SURVEY_FORM_URL = 'https://forms.gle/6ZE822zcXxfD94i68';
export const SURVEY_SHORT_URL = 'bit.ly/surveyecukai';

// The session is on Tue 22 Dec 2026. Both the popup and the section retire
// once that day is over (midnight MYT), so nobody fills in a closed form.
export const SURVEY_ENDS = new Date('2026-12-23T00:00:00+08:00');

export function isSurveyLive(now = Date.now()): boolean {
  return now < SURVEY_ENDS.getTime();
}
