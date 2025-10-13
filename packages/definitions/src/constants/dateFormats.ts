export const DATE_FORMATS = {
  /**
   * format -> 8th Jun 2022, 1:13:23 PM
   */
  "Do MMM YY, h:mm:ss A": "Do MMM YY, h:mm:ss A",
  /**
   * format -> 8th Jun
   */
  "DD MMM": "DD MMM",
  /**
   * format -> 8th Jun 2022
   */
  "Do MMM YYYY": "Do MMM YYYY",
  /**
   * format -> 8 Jun 22
   */
  "DD MMM YY": "DD MMM YY",
  /**
   * format -> 8th, Jun 2022
   */
  "Do, MMM YYYY": "Do, MMM YYYY",
  /**
   * format -> 03 2022, week of the year
   */
  "WW-YYYY": "WW-YYYY",
  /**
   * format -> 2018-02-09
   */
  "YYYY-MM-DD": "YYYY-MM-DD",
  /**
   * format -> 09 02 2018
   */
  "DD MM YYYY": "DD MM YYYY",
  /**
   * format -> 10 Nov 2022
   */
  "DD MMM YYYY": "DD MMM YYYY",
  /**
   * format -> 2018-02-Th
   */
  "yyyy-MM-dd": "yyyy-MM-dd",
  /**
   * format -> 26-04-2018 23:43
   */
  "DD-MM-YYYY HH:mm": "DD-MM-YYYY HH:mm",
  /**
   * format -> January 3rd 2022, 8:43:56 am
   */
  "MMMM Do YYYY, h:mm:ss a": "MMMM Do YYYY, h:mm:ss a",
  /**
   * format -> 10/11/22, 12:13 pm
   */
  "DD/MM/YY[,] h:mm a": "DD/MM/YY[,] h:mm a",
  /**
   * format -> 10/11/2022
   */
  "DD/MM/YYYY": "DD/MM/YYYY",
  /**
   * format -> 10/11/22
   */
  "DD/MM/YY": "DD/MM/YY",
  /**
   * format -> 10-Nov-2022 12:20:55 PM
   */
  "DD-MMM-YYYY h:mm:ss A": "DD-MMM-YYYY h:mm:ss A",
  /**
   * format -> 9:23:38 PM
   */
  "h:mm:ss A": "h:mm:ss A",
  /**
   * format -> 11:23:38 PM
   */
  "hh:mm:ss A": "hh:mm:ss A",
  /**
   * format -> 11:23:38 pm
   */
  "h:mm:ss a": "h:mm:ss a",
  /**
   * format -> 12h:26m:21s
   */
  "HH[h]:mm[m]:ss[s]": "HH[h]:mm[m]:ss[s]",
  /**
   * format -> 12:29:41
   */
  "HH:mm:ss": "HH:mm:ss",
  /**
   * format -> 12.29
   */
  "HH.mm": "HH.mm",
  /**
   * format -> 12:29 AM
   */
  "HH:mm A": "HH:mm A",
  /**
   * format -> Nov 2022
   */
  "MMM YYYY": "MMM YYYY",
  /**
   * format -> 10 Nov 22
   */
  "D MMM YY": "D MMM YY",
  /**
   *  format -> 2022-11-Th
   */
  "YYYY-MM-dd": "YYYY-MM-dd",
  /**
   * format -> 8:02 PM
   */
  LT: "LT",
  /**
   * format -> 08/16/2018
   */
  L: "L",
  /**
   * format -> 23:43
   */
  "mm:ss": "mm:ss",
  /**
   * format -> Nov 10 2022
   */
  "MMM DD YYYY": "MMM DD YYYY",
  /**
   * format -> 2022-11-10T13:06:30
   */
  "YYYY-MM-DDTHH:mm:ss": "YYYY-MM-DDTHH:mm:ss",
  /**
   *  format -> 02:03 PM z, 10-11-22
   */
  "hh:mm A z, DD-MM-YY": "hh:mm A z, DD-MM-YY",
  /**
   * format -> November
   */
  MMMM: "MMMM",
  /**
   *  format -> 19th Dec 2022, 06:18
   */
  "Do MMM YYYY, HH:mm": "Do MMM YYYY, HH:mm",
  /**
   * format -> Feb 12 2023 12:55:11 pm
   */
  "MMM DD YYYY h:mm:ss a": "MMM DD YYYY h:mm:ss a",
} as const;

/** Time in Milliseconds */
export const TIME_IN_MS = {
  SECOND: 1000,
  MINUTE: 60_000,
  HOUR: 3_600_000,
  DAY: 86_400_000,
  WEEK: 604_800_000,
} as const;
