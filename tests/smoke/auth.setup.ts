import { test as setup, expect } from "@playwright/test";
import { LoginPage } from "../../pages/LoginPage";
import { UserGenerator } from "../../utils/user-generator";
import path from "node:path";
import { mkdir } from "node:fs/promises";

const authFile = path.join(process.cwd(), "playwright/.auth/user.json");

setup("authenticate user via API registration", async ({ page, request }) => {
  const user = UserGenerator.generateUser();

  const registerResponse = await request.post(
    "https://api.practicesoftwaretesting.com/users/register",
    {
      data: {
        first_name: user.firstName,
        last_name: user.lastName,
        dob: user.dob,
        phone: user.phone,
        address: {
          street: user.address,
          city: user.city,
          state: user.state,
          country: user.country || "UA",
          postal_code: user.postcode,
        },
        email: user.email,
        password: user.password,
      },
    },
  );

  const responseBody = await registerResponse.text();

  if (registerResponse.status() !== 201) {
    throw new Error(
      `Registration failed with status ${registerResponse.status()}: ${responseBody}`,
    );
  }

  const loginPage = new LoginPage(page);

  await loginPage.open();
  await loginPage.login(user.email, user.password);

  await expect(page).toHaveURL(/\/account/);

  await mkdir(path.dirname(authFile), { recursive: true });

  await page.context().storageState({
    path: authFile,
  });
});
