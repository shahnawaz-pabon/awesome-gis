import type { UpazilaProps } from "@/types/geo";

/** Current district names for the spellings used in the upazila dataset (NAME_3). */
const DISTRICTS: Record<string, string> = {
  Barisal: "Barishal",
  Borgona: "Barguna",
  Jhalakati: "Jhalokati",
  "Choua Danga": "Chuadanga",
  Jessore: "Jashore",
  Kustia: "Kushtia",
  Shatkhira: "Satkhira",
  Gopalgonj: "Gopalganj",
  Manikgonj: "Manikganj",
  Munshigonj: "Munshiganj",
  "Naray Angonj": "Narayanganj",
  Narshingdi: "Narsingdi",
  Nasirabad: "Mymensingh",
  Netrakona: "Netrokona",
  Bandarbon: "Bandarban",
  Chittagong: "Chattogram",
  Comilla: "Cumilla",
  Khagrachari: "Khagrachhari",
  "Parbattya Chattagram": "Rangamati",
  Bogra: "Bogura",
  Gaibanda: "Gaibandha",
  Jaipurhat: "Joypurhat",
  Nawabganj: "Chapainawabganj",
  Rongpur: "Rangpur",
  Sirajgonj: "Sirajganj",
  Hobiganj: "Habiganj",
  "Sun Amgonj": "Sunamganj",
};

const DIVISIONS: Record<string, string> = { Barisal: "Barishal", Chittagong: "Chattogram" };

/** Districts whose division differs from the dataset, which predates two divisions. */
const MOVED: Record<string, string> = {
  ...Object.fromEntries(
    ["Rangpur", "Dinajpur", "Kurigram", "Gaibandha", "Nilphamari", "Lalmonirhat", "Thakurgaon", "Panchagarh"].map((d) => [d, "Rangpur"])
  ),
  ...Object.fromEntries(["Mymensingh", "Jamalpur", "Netrokona", "Sherpur"].map((d) => [d, "Mymensingh"])),
  Pirojpur: "Barishal",
};

export const districtName = (p: Pick<UpazilaProps, "NAME_3">) => DISTRICTS[p.NAME_3] ?? p.NAME_3;

export const divisionName = (p: Pick<UpazilaProps, "NAME_1" | "NAME_3">) =>
  MOVED[districtName(p)] ?? DIVISIONS[p.NAME_1] ?? p.NAME_1;
