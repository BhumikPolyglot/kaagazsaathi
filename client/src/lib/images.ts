export const UNSPLASH_IMAGES = {
  notebookGlasses:
    "https://images.unsplash.com/photo-1644030692585-5cacde03d84a?auto=format&fit=crop&w=900&q=80",
  checklistPen:
    "https://images.unsplash.com/photo-1631557776808-91908aba7ca0?auto=format&fit=crop&w=900&q=80",
  glassesBook:
    "https://images.unsplash.com/photo-1447968954315-3f0c44f7313c?auto=format&fit=crop&w=900&q=80",
  medicineBlister:
    "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=900&q=80",
  mobileReading:
    "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=80",
  notesPhone:
    "https://images.unsplash.com/photo-1520076794559-6a1229412a42?auto=format&fit=crop&w=900&q=80",
  officialPaper:
    "https://images.unsplash.com/photo-1594046185125-dc38e9abf8b0?auto=format&fit=crop&w=900&q=80",
  signingForm:
    "https://images.unsplash.com/photo-1763729805496-b5dbf7f00c79?auto=format&fit=crop&w=900&q=80",
  billPayment:
    "https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?auto=format&fit=crop&w=900&q=80",
  medicalPills:
    "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&w=900&q=80",
  legalContract:
    "https://images.unsplash.com/photo-1521791055366-0d553872125f?auto=format&fit=crop&w=900&q=80",
} as const;

export const UNSPLASH_PORTRAITS = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80",
] as const;

export function unsplashWidth(url: string, width: number): string {
  return url.replace(/w=\d+/, `w=${width}`);
}
