import type { Tab } from "./profileTab";
// declara variáavel nextTab
let nextTab: Tab | null = null;
// função principal
export function setNextTab(tab: Tab | null) {
  nextTab = tab;
}
// função que retorna a próxima aba
export function getNextTab() {
  return nextTab;
}