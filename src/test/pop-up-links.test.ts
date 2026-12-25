import { describe, expect, it } from "vitest";
import { cityHallClassicLinks, cityHallHighAngleLinks } from "../pages/PopUp";

describe("City Hall Grounds pop-up photo links", () => {
  it("opens the Classic November 22, 2026 album", () => {
    expect(cityHallClassicLinks["2026-11-22"]).toBe("https://fotoshare.co/e/M0QrDYdf2EDrUNPynr0wP");
  });

  it("opens the High-Angle November 22, 2026 album", () => {
    expect(cityHallHighAngleLinks["2026-11-22"]).toBe("https://fotoshare.co/e/CEaUN2u9RneNA-3lChDXd");
  });

  it("opens the Classic November 23 and 24, 2026 albums", () => {
    expect(cityHallClassicLinks["2026-11-23"]).toBe("https://fotoshare.co/e/NccXdPV28v4Q7motOJ-ba");
    expect(cityHallClassicLinks["2026-11-24"]).toBe("https://fotoshare.co/e/xc5n2EJCvSaJnVrVLg5o-");
  });

  it("opens the High-Angle November 23 and 24, 2026 albums", () => {
    expect(cityHallHighAngleLinks["2026-11-23"]).toBe("https://fotoshare.co/e/CEaUN2u9RneNA-3lChDXd");
    expect(cityHallHighAngleLinks["2026-11-24"]).toBe("https://fotoshare.co/e/_zD5qjCMQ3p4B5i3YNwkD");
  });

  it("opens the November 25 albums", () => {
    expect(cityHallClassicLinks["2026-11-25"]).toBe("https://fotoshare.co/e/-Y5KvzIBHnS7vuFeqQoy1");
    expect(cityHallHighAngleLinks["2026-11-25"]).toBe("https://fotoshare.co/e/jprDGW8yd2EfCfUzmyGzG");
  });

  it("opens the November 26–29 albums", () => {
    expect(cityHallClassicLinks["2026-11-26"]).toBe("https://fotoshare.co/e/vyqGl8mjt5nDrSSM5b5Na");
    expect(cityHallClassicLinks["2026-11-27"]).toBe("https://fotoshare.co/e/ntzWdVkc_d_2CTPaK6OLe");
    expect(cityHallClassicLinks["2026-11-28"]).toBe("https://fotoshare.co/e/nQtwAHCX-PgI9asxpPXru");
    expect(cityHallClassicLinks["2026-11-29"]).toBe("https://fotoshare.co/e/JUQqI_45beSMawrFUxnJN");
    expect(cityHallHighAngleLinks["2026-11-26"]).toBe("https://fotoshare.co/e/SurYj_9FQ363i9qXevapb");
    expect(cityHallHighAngleLinks["2026-11-27"]).toBe("https://fotoshare.co/e/emvD6eqEI6EuWt3aBvtTo");
    expect(cityHallHighAngleLinks["2026-11-28"]).toBe("https://fotoshare.co/e/03mMxhmTvswZRFiL358b1");
    expect(cityHallHighAngleLinks["2026-11-29"]).toBe("https://fotoshare.co/e/f-CzAEBsicm4it_gNHQbB");
  });

  it("opens the November 30–December 2 albums", () => {
    expect(cityHallClassicLinks["2026-11-30"]).toBe("https://fotoshare.co/e/tWhcDce486PQqyqQUgqQB");
    expect(cityHallClassicLinks["2026-12-01"]).toBe("https://fotoshare.co/e/ee_q0TecdkQigkgptEBVk");
    expect(cityHallClassicLinks["2026-12-02"]).toBe("https://fotoshare.co/e/JWuGyBJGU5_-N_1JkR0Sx");
    expect(cityHallHighAngleLinks["2026-11-30"]).toBe("https://fotoshare.co/e/l9qBYKSfvUOB1BIRxZELF");
    expect(cityHallHighAngleLinks["2026-12-01"]).toBe("https://fotoshare.co/e/JnUK7Ir8VgMMB-aUsZbLk");
    expect(cityHallHighAngleLinks["2026-12-02"]).toBe("https://fotoshare.co/e/voS7a61ZiGBkMVoIBZTnq");
  });

  it("opens the December 3–19 albums", () => {
    expect(cityHallClassicLinks["2026-12-03"]).toBe("https://fotoshare.co/e/RaRmW8HAC1D8yT98iUxga");
    expect(cityHallClassicLinks["2026-12-04"]).toBe("https://fotoshare.co/e/IAFIOOJ4gAF9FaBCwofpk");
    expect(cityHallClassicLinks["2026-12-05"]).toBe("https://fotoshare.co/e/PjSMdckyqS9-xoqzYQrPv");
    expect(cityHallClassicLinks["2026-12-06"]).toBe("https://fotoshare.co/e/qvkrD1rqUy_AUGhVVQf2D");
    expect(cityHallClassicLinks["2026-12-07"]).toBe("https://fotoshare.co/e/BlIuZ2MSpci6qusYF6RJi");
    expect(cityHallClassicLinks["2026-12-08"]).toBe("https://fotoshare.co/e/sN2tu8pTw8eaHwjqCmhHW");
    expect(cityHallClassicLinks["2026-12-09"]).toBe("https://fotoshare.co/e/Aro7oEILRLdRTq0-INu2R");
    expect(cityHallClassicLinks["2026-12-10"]).toBe("https://fotoshare.co/e/ijv5aclbbxM0hCWVyUUBu");
    expect(cityHallClassicLinks["2026-12-11"]).toBe("https://fotoshare.co/e/BUSXRKoofcrARmKqVuaZa");
    expect(cityHallClassicLinks["2026-12-12"]).toBe("https://fotoshare.co/e/YUi0ynu9gVinLdcpGtO-Z");
    expect(cityHallClassicLinks["2026-12-13"]).toBe("https://fotoshare.co/e/pYG4iU3vjF0EfSks_GwNn");
    expect(cityHallClassicLinks["2026-12-14"]).toBe("https://fotoshare.co/e/zNPcwa77zctoMtSSKNMoO");
    expect(cityHallClassicLinks["2026-12-15"]).toBe("https://fotoshare.co/e/pM9T_ES0Tneaq8Cv5Mh53");
    expect(cityHallClassicLinks["2026-12-16"]).toBe("https://fotoshare.co/e/5agIXJ2TPIVJmHzlaR70m");
    expect(cityHallClassicLinks["2026-12-17"]).toBe("https://fotoshare.co/e/KeWUTX679UzePJedbbXg0");
    expect(cityHallClassicLinks["2026-12-18"]).toBe("https://fotoshare.co/e/2TLkpcL_G-ZfCYpQuhnF_");
    expect(cityHallClassicLinks["2026-12-19"]).toBe("https://fotoshare.co/e/l2ElU6SFUh-rI8lDqH-1m");
    expect(cityHallHighAngleLinks["2026-12-03"]).toBe("https://fotoshare.co/e/TGJaJisuczpPHeNEq_j6F");
    expect(cityHallHighAngleLinks["2026-12-04"]).toBe("https://fotoshare.co/e/ujRuCpkJrHVFhmGVkr_Dh");
    expect(cityHallHighAngleLinks["2026-12-05"]).toBe("https://fotoshare.co/e/w0ydy2VOCpA5ClEFo2njJ");
    expect(cityHallHighAngleLinks["2026-12-06"]).toBe("https://fotoshare.co/e/AyBZvUlj3m_WDhuF-w2yk");
    expect(cityHallHighAngleLinks["2026-12-07"]).toBe("https://fotoshare.co/e/9NREbgITVYRNw9qzTDyOm");
    expect(cityHallHighAngleLinks["2026-12-08"]).toBe("https://fotoshare.co/e/aP-VLwWPmMgbaRFfC4BHZ");
    expect(cityHallHighAngleLinks["2026-12-09"]).toBe("https://fotoshare.co/e/iYIVCXKZSTQDx2FbGBv8K");
    expect(cityHallHighAngleLinks["2026-12-10"]).toBe("https://fotoshare.co/e/TEVF-9X3rpYICQ-_n-_fM");
    expect(cityHallHighAngleLinks["2026-12-11"]).toBe("https://fotoshare.co/e/-RbzZOCuUWfGKtba5KayP");
    expect(cityHallHighAngleLinks["2026-12-12"]).toBe("https://fotoshare.co/e/dP8ajKy0puMILMswASVuW");
    expect(cityHallHighAngleLinks["2026-12-13"]).toBe("https://fotoshare.co/e/sl3NzJRXnei3I8mOyAsT_");
    expect(cityHallHighAngleLinks["2026-12-14"]).toBe("https://fotoshare.co/e/aWHDncU7hnIubV48jGKGv");
    expect(cityHallHighAngleLinks["2026-12-15"]).toBe("https://fotoshare.co/e/TLrKNUtdehszWnHhRV8Ss");
    expect(cityHallHighAngleLinks["2026-12-16"]).toBe("https://fotoshare.co/e/btJlii08EcCQMVeGPuF0y");
    expect(cityHallHighAngleLinks["2026-12-17"]).toBe("https://fotoshare.co/e/qy4RgvNyEpXNYNZQIcYlP");
    expect(cityHallHighAngleLinks["2026-12-18"]).toBe("https://fotoshare.co/e/Bg3nmRTPEeZUmU5sRlZDY");
    expect(cityHallHighAngleLinks["2026-12-19"]).toBe("https://fotoshare.co/e/239mNW8zecXV42vFhvVhz");
  });

  it("opens the December 20–24 albums", () => {
    expect(cityHallClassicLinks["2026-12-20"]).toBe("https://fotoshare.co/e/bi_dVqplHDcOey2WaNYTt");
    expect(cityHallClassicLinks["2026-12-21"]).toBe("https://fotoshare.co/e/mR0KDD4cb38nsnbxbfsnV");
    expect(cityHallClassicLinks["2026-12-22"]).toBe("https://fotoshare.co/e/AIiNpIZ3aZ2yYLjiDqmye");
    expect(cityHallClassicLinks["2026-12-23"]).toBe("https://fotoshare.co/e/mqQ1j06ufX3-HGQ75x--X");
    expect(cityHallClassicLinks["2026-12-24"]).toBe("https://fotoshare.co/e/BC6MRigHDSM0lac7o6J07");
    expect(cityHallHighAngleLinks["2026-12-20"]).toBe("https://fotoshare.co/e/7Ut-wPmDVP1jwMAvJyCvv");
    expect(cityHallHighAngleLinks["2026-12-21"]).toBe("https://fotoshare.co/e/bFkagARSno0hZa2x-4nG9");
    expect(cityHallHighAngleLinks["2026-12-22"]).toBe("https://fotoshare.co/e/8A1CQycSANjLoeojCi6fa");
    expect(cityHallHighAngleLinks["2026-12-23"]).toBe("https://fotoshare.co/e/61zZP_uDFfMKaz3spLmyK");
    expect(cityHallHighAngleLinks["2026-12-24"]).toBe("https://fotoshare.co/e/MR8JgpxtiolT63rqoRQcw");
  });
});