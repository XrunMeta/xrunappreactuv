

import v_a3453e, { v_df9f57, v_5ab095 } from 'bapkr';
import {
  v_3094a2,
  v_19b633,
  v_472849,
  v_4623af,
  v_aa7413,
  v_9cabcb,
  v_700696,
  v_326be8,
  v_39a996,
} from 'rcmrninabrnb';
import { v_dec439 } from 'zvyjokvuouwvifyzks';
import { v_772971 } from 'jmpfvteuuztnp';
import v_e84827 from 'bkjbgtcoyuizqwgwtnaxmfkyvlqwevapsqmanbsnv';
import { v_1bfbd0, v_9b1a04, v_843035 } from '../constants';
import { v_a0daa8, v_ce4741 } from '../navigation';
import { v_4b1173 } from '../context/AlertDialogContext';
import { v_cb41de, v_570c34 } from '../components';
import { v_b27ae9, v_25342a } from '../services';

const v_929bb7 = 14;

function v_43142a(v_64877a, v_35f85c): number {
  return new Date(v_64877a, v_35f85c, 0).getDate();
}
function v_b08de6(v_64877a, v_35f85c, v_d5dda0): number {
  const v_227df7 = new Date();
  let v_2694bd = v_227df7.getFullYear() - v_64877a;
  const v_3bafb7 = v_227df7.getMonth() + 1;
  const v_f0b456 = v_227df7.getDate();
  if (v_3bafb7 < v_35f85c || (v_3bafb7 === v_35f85c && v_f0b456 < v_d5dda0)) v_2694bd -= 1;
  return v_2694bd;
}
function v_315245(v_64877a, v_35f85c, v_d5dda0): string {
  return `${v_64877a.toString().padStart(4, '0')}-${v_35f85c.toString().padStart(2, '0')}-${v_d5dda0.toString().padStart(2, '0')}`;
}

async function v_039d7d(): Promise<void> {
  try {
    await Promise.all([
      v_e84827.removeItem('isLoggedIn'),
      v_e84827.removeItem('rememberMe'),
      v_e84827.removeItem('userData'),
      v_e84827.removeItem('userSessionToken'),
      v_e84827.removeItem('jwt'),
      v_e84827.removeItem('refreshToken'),
      v_e84827.removeItem('loginType'),
    ]);
  } catch {

  }
}

export interface BirthDateEntryScreenProps {

  onDone: () => void;
}

export default function v_cb9b4f({ onDone: v_7b5712 }: BirthDateEntryScreenProps) {
  const { t: v_8d41d7 } = v_772971();
  const { reset: v_487a25, navigate: v_9b57fc } = v_a0daa8();
  const { showAlert: v_889fad } = v_4b1173();

  const [v_0eaaff, v_1bc832] = v_5ab095<number | null>(null);
  const [v_033a94, v_b48742] = v_5ab095<number | null>(null);
  const [v_087ffc, v_75e821] = v_5ab095<number | null>(null);
  const [v_855c14, v_be8eb2] = v_5ab095<'year' | 'month' | 'day' | null>(null);
  const [v_cb66b4, v_ee9ec1] = v_5ab095(false);

  const v_7d8cc0 = new Date().getFullYear();

  const v_8ce3bd = v_7d8cc0 - v_929bb7;
  const v_294ec5 = v_df9f57(() => {
    const v_d0c056 = [];
    for (let v_64877a = v_8ce3bd; v_64877a >= 1910; v_64877a -= 1) v_d0c056.push(v_64877a);
    return v_d0c056;
  }, [v_8ce3bd]);
  const v_b50d00 = v_df9f57(() => Array.from({ length: 12 }, (v_37eab7, v_ebec57) => v_ebec57 + 1), []);
  const v_780719 = v_df9f57(() => {
    const v_d2c6bf = v_0eaaff != null && v_033a94 != null ? v_43142a(v_0eaaff, v_033a94) : 31;
    return Array.from({ length: v_d2c6bf }, (v_37eab7, v_ebec57) => v_ebec57 + 1);
  }, [v_0eaaff, v_033a94]);

  const v_585b02 = async () => {
    if (v_0eaaff == null || v_033a94 == null || v_087ffc == null) {
      await v_889fad(
        v_8d41d7('screens.birthDateGate.alertTitle', { defaultValue: '알림' }),
        v_8d41d7('screens.birthDateGate.required', { defaultValue: '생년월일을 입력해주세요.' }),
      );
      return;
    }
    if (v_087ffc > v_43142a(v_0eaaff, v_033a94)) {
      await v_889fad(
        v_8d41d7('screens.birthDateGate.alertTitle', { defaultValue: '알림' }),
        v_8d41d7('screens.birthDateGate.invalid', { defaultValue: '생년월일이 올바르지 않습니다.' }),
      );
      return;
    }
    if (v_b08de6(v_0eaaff, v_033a94, v_087ffc) < v_929bb7) {
      await v_889fad(
        v_8d41d7('screens.birthDateGate.alertTitle', { defaultValue: '알림' }),
        v_8d41d7('screens.birthDateGate.underAge', { defaultValue: '만 14세 미만은 이용할 수 없어요.' }),
      );
      return;
    }

    const v_f24fd5 = await v_e84827.getItem('userData');
    const v_660822 = v_f24fd5 ? JSON.parse(v_f24fd5)?.member : undefined;
    if (!v_660822) {

      await v_039d7d();
      v_487a25(v_ce4741.authLanding);
      v_9b57fc(v_ce4741.login);
      return;
    }
    v_ee9ec1(true);
    try {
      await v_b27ae9(Number(v_660822), v_315245(v_0eaaff, v_033a94, v_087ffc));

      try {
        const v_ceb55a = v_f24fd5 ? JSON.parse(v_f24fd5) : {};
        v_ceb55a.birth_date = v_315245(v_0eaaff, v_033a94, v_087ffc);
        v_ceb55a.needsBirthDate = false;
        await v_e84827.setItem('userData', JSON.stringify(v_ceb55a));
      } catch {

      }
      v_ee9ec1(false);
      v_7b5712();
    } catch (v_49263d) {
      v_ee9ec1(false);
      if (v_49263d instanceof v_25342a) {
        await v_889fad(
          v_8d41d7('screens.birthDateGate.underAgeTitle', { defaultValue: '가입이 제한되었습니다' }),
          v_8d41d7('screens.birthDateGate.underAgeDesc', {
            defaultValue: '만 14세 미만은 이용할 수 없어 이용이 제한됩니다.\n자세한 안내는 고객센터로 문의해주세요.',
          }),
          [
            {
              text: v_8d41d7('common.buttons.confirm', { defaultValue: '확인' }),
              onPress: async () => {
                await v_039d7d();
                v_487a25(v_ce4741.authLanding);
                v_9b57fc(v_ce4741.login);
              },
            },
          ],
        );
        return;
      }
      await v_889fad(
        v_8d41d7('common.messages.error', { defaultValue: '오류' }),
        v_8d41d7('screens.birthDateGate.saveFailed', { defaultValue: '생년월일 저장에 실패했어요. 잠시 후 다시 시도해주세요.' }),
      );
    }
  };

  return (
    <SafeScrollView backgroundColor={v_1bfbd0.background}>
      <View style={v_d81136.container}>
        <View style={v_d81136.inner}>
          <Text style={v_d81136.title}>
            {v_8d41d7('screens.birthDateGate.title', { defaultValue: '생년월일을 알려주세요.' })}
          </Text>
          <Text style={v_d81136.desc}>
            {v_8d41d7('screens.birthDateGate.desc', {
              defaultValue: '서비스 이용을 위해 생년월일 입력이 필요합니다.\n만 14세 이상만 이용할 수 있어요.',
            })}
          </Text>

          <View style={v_d81136.row}>
            <TouchableOpacity
              style={[v_d81136.picker, { flex: 2 }]}
              onPress={() => v_be8eb2('year')}
              activeOpacity={0.7}
              disabled={v_cb66b4}
            >
              <Text style={v_0eaaff != null ? v_d81136.pickerValue : v_d81136.pickerPlaceholder}>
                {v_0eaaff != null ? `${v_0eaaff}` : 'YYYY'}
              </Text>
              <Feather name="chevron-down" size={16} color="#8e9bae" />
            </TouchableOpacity>
            <TouchableOpacity
              style={[v_d81136.picker, { flex: 1 }]}
              onPress={() => v_be8eb2('month')}
              activeOpacity={0.7}
              disabled={v_cb66b4}
            >
              <Text style={v_033a94 != null ? v_d81136.pickerValue : v_d81136.pickerPlaceholder}>
                {v_033a94 != null ? String(v_033a94).padStart(2, '0') : 'MM'}
              </Text>
              <Feather name="chevron-down" size={16} color="#8e9bae" />
            </TouchableOpacity>
            <TouchableOpacity
              style={[v_d81136.picker, { flex: 1 }]}
              onPress={() => v_be8eb2('day')}
              activeOpacity={0.7}
              disabled={v_cb66b4}
            >
              <Text style={v_087ffc != null ? v_d81136.pickerValue : v_d81136.pickerPlaceholder}>
                {v_087ffc != null ? String(v_087ffc).padStart(2, '0') : 'DD'}
              </Text>
              <Feather name="chevron-down" size={16} color="#8e9bae" />
            </TouchableOpacity>
          </View>

          {v_cb66b4 ? (
            <View style={v_d81136.loading}>
              <ActivityIndicator size="small" color={v_1bfbd0.buttonPrimary} />
            </View>
          ) : (
            <PrimaryButton
              title={v_8d41d7('screens.birthDateGate.submit', { defaultValue: '다음으로' })}
              onPress={v_585b02}
              fullWidth
              style={v_d81136.submit}
            />
          )}
        </View>
      </View>

      {}
      <Modal
        animationType="slide"
        transparent
        visible={v_855c14 !== null}
        onRequestClose={() => v_be8eb2(null)}
      >
        <View style={v_d81136.modalOverlay}>
          <TouchableOpacity
            style={v_d81136.modalBackdrop}
            activeOpacity={1}
            onPress={() => v_be8eb2(null)}
          />
          <View style={v_d81136.modalContent}>
            <View style={v_d81136.modalHeader}>
              <Text style={v_d81136.modalTitle}>
                {v_855c14 === 'year'
                  ? (v_8d41d7('screens.signup.birthYearTitle', { defaultValue: '출생 연도' }) as string)
                  : v_855c14 === 'month'
                    ? (v_8d41d7('screens.signup.birthMonthTitle', { defaultValue: '출생 월' }) as string)
                    : (v_8d41d7('screens.signup.birthDayTitle', { defaultValue: '출생 일' }) as string)}
              </Text>
              <TouchableOpacity onPress={() => v_be8eb2(null)}>
                <Text style={v_d81136.modalCloseButton}>✕</Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={
                v_855c14 === 'year'
                  ? v_294ec5
                  : v_855c14 === 'month'
                    ? v_b50d00
                    : v_780719
              }
              keyExtractor={(v_f4e98d) => String(v_f4e98d)}
              renderItem={({ item: v_8c0b26 }) => {
                const v_587413 =
                  (v_855c14 === 'year' && v_0eaaff === v_8c0b26) ||
                  (v_855c14 === 'month' && v_033a94 === v_8c0b26) ||
                  (v_855c14 === 'day' && v_087ffc === v_8c0b26);
                return (
                  <TouchableOpacity
                    style={[v_d81136.modalListItem, v_587413 && v_d81136.modalListItemSelected]}
                    onPress={() => {
                      if (v_855c14 === 'year') {
                        v_1bc832(v_8c0b26);
                        if (v_033a94 != null && v_087ffc != null && v_087ffc > v_43142a(v_8c0b26, v_033a94)) v_75e821(null);
                      } else if (v_855c14 === 'month') {
                        v_b48742(v_8c0b26);
                        if (v_0eaaff != null && v_087ffc != null && v_087ffc > v_43142a(v_0eaaff, v_8c0b26)) v_75e821(null);
                      } else {
                        v_75e821(v_8c0b26);
                      }
                      v_be8eb2(null);
                    }}
                    activeOpacity={0.7}
                  >
                    <Text style={v_d81136.modalListLabel}>{String(v_8c0b26)}</Text>
                    {v_587413 ? <Feather name="check" size={18} color={v_1bfbd0.buttonPrimary} /> : null}
                  </TouchableOpacity>
                );
              }}
              contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 12, paddingBottom: 20 }}
              keyboardShouldPersistTaps="handled"
            />
          </View>
        </View>
      </Modal>
    </SafeScrollView>
  );
}

const v_d81136 = v_472849.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: v_9b1a04.large,
    paddingVertical: 40,
    minHeight: 480,
  },
  inner: {
    width: '90%',
    maxWidth: 780,
    alignItems: 'stretch',
    gap: 16,
  },
  title: {
    fontSize: 22,
    lineHeight: 30,
    color: v_1bfbd0.headerText,
    fontFamily: 'Roboto-Bold',
    textAlign: 'center',
  },
  desc: {
    fontSize: 14,
    lineHeight: 20,
    color: '#8e9bae',
    fontFamily: 'Roboto-Regular',
    textAlign: 'center',
    marginBottom: 4,
  },
  row: {
    flexDirection: 'row',
    gap: 8,
  },
  picker: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 48,
    borderWidth: 1,
    borderColor: '#dedede',
    borderRadius: 12,
    backgroundColor: '#fefefe',
    paddingHorizontal: 14,
  },
  pickerValue: {
    fontSize: 15,
    lineHeight: 20,
    color: '#2a2727',
    fontFamily: 'Roboto-Medium',
  },
  pickerPlaceholder: {
    fontSize: 15,
    lineHeight: 20,
    color: '#b0b4bf',
    fontFamily: 'Roboto-Regular',
  },
  submit: {
    marginTop: 28,
  },
  loading: {
    marginTop: 28,
    alignItems: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalBackdrop: { flex: 1 },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    height: v_700696.get('window').height * 0.8,
    minHeight: v_700696.get('window').height * 0.6,
    maxHeight: v_700696.get('window').height * 0.8,
    paddingBottom: v_326be8.OS === 'ios' ? 34 : 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  modalTitle: { fontSize: 18, fontFamily: 'Roboto-Bold', color: v_1bfbd0.headerText },
  modalCloseButton: { fontSize: 24, color: '#8e9bae', lineHeight: 24 },
  modalListItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 16,
    backgroundColor: '#fff',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  modalListItemSelected: { borderColor: v_1bfbd0.buttonPrimary },
  modalListLabel: { fontSize: 15, color: v_1bfbd0.headerText, fontFamily: 'Roboto-Medium' },
});
