const env = import.meta.env;

function fromEnv(value: unknown, fallback: string): string {
  if (typeof value !== "string") {
    return fallback;
  }
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : fallback;
}

const statDefaults = [
  { label: "Communities served", value: "42", detail: "nutrition circles" },
  { label: "Deliveries / week", value: "350+", detail: "across Kigali" },
  { label: "Women suppliers", value: "68%", detail: "of our farmer network" }
];

const marketingStats = statDefaults.map((stat, index) => {
  const idx = index + 1;
  const labelKey = `VITE_STAT_${idx}_LABEL` as keyof ImportMetaEnv;
  const valueKey = `VITE_STAT_${idx}_VALUE` as keyof ImportMetaEnv;
  const detailKey = `VITE_STAT_${idx}_DETAIL` as keyof ImportMetaEnv;

  return {
    label: fromEnv(env[labelKey], stat.label),
    value: fromEnv(env[valueKey], stat.value),
    detail: fromEnv(env[detailKey], stat.detail)
  };
});

export const appConfig = {
  business: {
    name: fromEnv(env.VITE_BUSINESS_NAME, "Sigasira Amagara Ltd"),
    tagline: fromEnv(env.VITE_BUSINESS_TAGLINE, "Your Health, Our Concern."),
    location: fromEnv(env.VITE_BUSINESS_LOCATION, "Kigali, Rwanda"),
    phone: fromEnv(env.VITE_BUSINESS_PHONE, "+250 784 263 916"),
    email: fromEnv(env.VITE_BUSINESS_EMAIL, "imibereho.imirire2021@gmail.com"),
    deliveryPromise: fromEnv(
      env.VITE_DELIVERY_PROMISE,
      "Kigali same-day delivery • Regional partners across East Africa."
    ),
    orderGreeting: fromEnv(env.VITE_ORDER_GREETING, "Hello Sigasira Amagara team")
  },
  admin: {
    consoleName: fromEnv(env.VITE_ADMIN_CONSOLE_NAME, "Sigasira OS"),
    consoleHeader: fromEnv(env.VITE_ADMIN_CONSOLE_HEADER, "Operations Console"),
    consoleSubhead: fromEnv(
      env.VITE_ADMIN_CONSOLE_SUBHEAD,
      "Draft content, refresh categories, and curate education assets."
    ),
    loginNotice: fromEnv(
      env.VITE_ADMIN_LOGIN_NOTICE,
      "Only trusted Sigasira Amagara operators should continue. Need help? Contact the founder directly."
    )
  },
  marketing: {
    stats: marketingStats
  }
};

export type AppConfig = typeof appConfig;
