import { coreServices } from "./core";
import { specializedServices } from "./specialized";
import type { ServicePage } from "./types";

export type { ServicePage, ServiceFaq } from "./types";

export const services: ServicePage[] = [...coreServices, ...specializedServices];

export const serviceSlugs = services.map((service) => service.slug);

export function getService(slug: string): ServicePage | undefined {
  return services.find((service) => service.slug === slug);
}
