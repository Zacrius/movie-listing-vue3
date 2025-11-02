import { ref, watch } from "vue";

export function useLocalStorage<T>(key: string, initial: T) {
  const stored = localStorage.getItem(key);
  const state = ref<T>(stored ? (JSON.parse(stored) as T) : initial);

  watch(
    state,
    (val) => {
      try {
        localStorage.setItem(key, JSON.stringify(val));
      } catch (err) {
        console.warn(`Failed to save ${key} to localStorage:`, err);
      }
    },
    { deep: true }
  );

  return state;
}
