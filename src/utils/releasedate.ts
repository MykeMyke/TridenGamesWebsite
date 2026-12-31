import { isBefore, isAfter, addWeeks, addMonths } from "date-fns";
import { toLocalString } from "./formatting";

export function ReleaseDate(patreonDate: any, generalDate: any) {
  let ReleaseDate = "";
  const now = new Date();
  if (isBefore(generalDate, now)) {
    ReleaseDate = "Available for General Signup";
  } else if (isAfter(generalDate, now) && isBefore(patreonDate, now)) {
    ReleaseDate = "Patreon Members can sign up now! Releases to everybody on " + toLocalString(generalDate);
  } else if (isAfter(patreonDate, now)) {
    ReleaseDate = "Releases to Patreon Members on " + toLocalString(patreonDate);
  } else if (isAfter(generalDate, now)) {
    ReleaseDate = "Releases to everybody on " + toLocalString(generalDate);
  } else {
    ReleaseDate = "Something strange is going on with these dates...";
  }
  return ReleaseDate;
}

function addReleaseJitter(datetime: Date) {
  const jitterSeconds = Math.floor(Math.random() * 601) - 300;
  return new Date(datetime.getTime() + jitterSeconds * 1000);
}

function calcResDMReleaseDate(datetime: Date, patreon: boolean) {
  let releaseDate = new Date(); //default to right now

  if (!patreon) {
    // general release is on the 28th _before_ the game starts
    releaseDate = addMonths(datetime, -1);
    releaseDate.setDate(28);
    return addReleaseJitter(releaseDate);
  }

  // patreon release day depends on the half of the calendar month the game falls on
  releaseDate = addMonths(datetime, -1);
  if (datetime.getDate() < 16) {
    releaseDate.setDate(24);
  } else {
    releaseDate.setDate(25);
  }
  // Add a random time between -5 and +5 minutes to avoid multiple games going live at once.
  return addReleaseJitter(releaseDate);
}

export function calcReleaseDate(datetime: Date, staged: boolean, resDM: boolean, patreon: boolean = false) {
  if (resDM) {
    return calcResDMReleaseDate(datetime, patreon);
  } else {
    if (staged && patreon) {
      return addWeeks(datetime, -2);
    }
    return addWeeks(datetime, -1);
  }
}
