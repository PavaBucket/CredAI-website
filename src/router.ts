import { createRouter, createWebHistory } from "vue-router";
import CredaiPage from "@/pages/CredaiPage.vue";
import PilotoPage from "@/pages/PilotoPage.vue";

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "credai",
      component: CredaiPage,
      alias: ["/index.html", "/credai", "/credai/", "/credai.html"]
    },
    {
      path: "/piloto",
      name: "piloto",
      component: PilotoPage,
      alias: ["/piloto/", "/piloto.html"]
    }
  ],
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition;
    if (to.hash) return { el: to.hash, behavior: "smooth", top: 96 };
    return { top: 0 };
  }
});
