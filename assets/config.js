/* Neurosurgery Intelligent Learning – site settings.
   endpoint: the Google Apps Script web app URL (ends in /exec). Leave "" to run without recording.
   forms: evaluation form per module; entry = the form's "Participant code" field id (entry.NNNN). */
window.NIL_CONFIG = {
  endpoint: "https://script.google.com/macros/s/AKfycbweFKqA2HkzuvW27e6USfJfBF3iebW5caMee3-EHLZchXEEGM0xbyMRryvPEUHn2smZuA/exec",
  forms: {
    hydrocephalus: { url: "https://docs.google.com/forms/d/e/1FAIpQLSfIMv9q5ZM0dPl0NCdlltvf59_EZtqUU5-5Mj7FUdDAKDl6Rg/viewform", entry: "entry.989707335" },
    aneurysms: { url: "https://docs.google.com/forms/d/e/1FAIpQLSeEL7TjNgSdWS3VCbotrXFo-ul5NMmJmVm9kbSt_7Vy39BrFA/viewform", entry: "entry.652911964" }
  }
};
