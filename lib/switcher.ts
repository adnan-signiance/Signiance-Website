export type Option = { readonly id: string; readonly name: string };

/** Runs in <head>, before anything is painted, so a visitor who chose another option never sees a flash of the
 *  default: puts the saved choice on <html> as data-<attribute>. The first option is the default and sets nothing. */
export const restoreScript = (attribute: string, key: string, options: readonly Option[]) =>
  `try{var v=localStorage.getItem("${key}");if(${JSON.stringify(options.slice(1).map((o) => o.id))}.indexOf(v)>=0)document.documentElement.dataset.${attribute}=v}catch(e){}`;
