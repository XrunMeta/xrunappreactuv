

import { v_de06a3, v_c4deb2, v_e662ae, v_5ab095 } from 'bapkr';
import v_e84827 from 'bkjbgtcoyuizqwgwtnaxmfkyvlqwevapsqmanbsnv';
import { v_a7ab3c } from '../services';

interface BirthDateGate {
  needs: boolean;
  loading: boolean;
  refresh: () => void;
}

export function v_90396a(v_042a8b): BirthDateGate {
  const [v_ce5d84, v_0bc5b7] = v_5ab095(false);
  const [v_683210, v_34a50a] = v_5ab095(true);
  const [v_9a5f22, v_6d48d1] = v_5ab095(0);

  const v_9468fd = v_e662ae(false);

  v_c4deb2(() => {
    let v_2008a4 = false;
    (async () => {
      if (!v_042a8b) {
        if (!v_2008a4) {
          v_0bc5b7(false);
          v_34a50a(false);
        }
        return;
      }
      if (v_9468fd.current) return;
      v_9468fd.current = true;
      try {

        const v_f24fd5 = await v_e84827.getItem('userData');
        const v_ef7306 = v_f24fd5 ? JSON.parse(v_f24fd5) : null;
        const v_660822 = v_ef7306?.member;
        if (!v_660822) {
          if (!v_2008a4) {
            v_0bc5b7(false);
            v_34a50a(false);
          }
          return;
        }

        const v_1a3d0b =
          typeof v_ef7306?.birth_date === 'string' && v_ef7306.birth_date.length > 0
            ? v_ef7306.birth_date
            : null;
        if (v_1a3d0b && v_9a5f22 === 0) {
          if (!v_2008a4) {
            v_0bc5b7(false);
            v_34a50a(false);
          }
          return;
        }

        const v_eb792a = await v_a7ab3c(Number(v_660822));
        const v_3ac7e7 = v_eb792a?.data?.[0] ?? {};
        const v_45033d =
          typeof v_3ac7e7.needsBirthDate === 'boolean'
            ? v_3ac7e7.needsBirthDate
            : !(typeof v_3ac7e7.birth_date === 'string' && v_3ac7e7.birth_date.length > 0);

        if (v_ef7306) {
          v_ef7306.birth_date = v_3ac7e7.birth_date ?? null;
          v_ef7306.needsBirthDate = v_45033d;
          try {
            await v_e84827.setItem('userData', JSON.stringify(v_ef7306));
          } catch {

          }
        }
        if (!v_2008a4) {
          v_0bc5b7(!!v_45033d);
          v_34a50a(false);
        }
      } catch (v_9e86fd) {

        console.warn('[useBirthDateGate] fetch failed, allowing through:', (v_9e86fd as Error)?.message);
        if (!v_2008a4) {
          v_0bc5b7(false);
          v_34a50a(false);
        }
      } finally {
        v_9468fd.current = false;
      }
    })();
    return () => {
      v_2008a4 = true;
    };
  }, [v_042a8b, v_9a5f22]);

  const v_1a1b9b = v_de06a3(() => v_6d48d1((v_8d41d7) => v_8d41d7 + 1), []);
  return { needs: v_ce5d84, loading: v_683210, refresh: v_1a1b9b };
}
