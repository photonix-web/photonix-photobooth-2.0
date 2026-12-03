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
});