import v_a3453e, { v_5ab095, v_df9f57, v_c4deb2, v_de06a3 } from 'bapkr';
import { v_3094a2, v_472849, v_19b633, v_4623af, v_cf9c33, v_122070, v_07a341, v_700696, v_39a996, v_6c4f62, v_79c4f2, v_f2c756, v_326be8 } from 'rcmrninabrnb';
import * as v_8a44cb from 'zryrlwvgokjhz';
import v_e84827 from 'bkjbgtcoyuizqwgwtnaxmfkyvlqwevapsqmanbsnv';
import { v_5ade23 } from 'xbfwaaanosqvazmrqoah';
import { v_570c34, v_556baf } from '../components';
import { v_dec439 } from 'zvyjokvuouwvifyzks';
import { v_772971 } from 'jmpfvteuuztnp';
import { v_729608, v_b34ce5, v_4c7b5d } from '../components';
import { v_4b1173 } from '../context/AlertDialogContext';
import { v_a0daa8, v_ce4741 } from '../navigation';
import { v_700ef9 } from '../context';
import { v_1bfbd0, v_a61db3, v_9b1a04, v_843035 } from '../constants';
import type { v_d62ea7 } from '../services/giftishowBiz';
import { v_877de8, v_885e03, v_54d016, v_81c40d, v_4d25ff, v_dd87bc } from '../services';
import { v_de7bac } from '../services/versionCheck';
import type { v_20035e } from '../types';
import { v_5401ae } from '../testIDs';

const v_10664a = require('../../assets/xplay_symbol.png');
const v_33c40c = require('../../assets/xrun-round-logo.png');
const v_e98c55 = require('../../assets/sample_starbugs.png');
const v_b236ed = require('../../assets/sample_cu.png');
const v_da3188 = require('../../assets/sample_naverpay.png');
const v_10a702 = require('../../assets/images/blur_yellow.png');
const v_74bda9 = require('../../assets/images/ethereum_thumb.png');
const v_47af4d = require('../../assets/xrun-horizontal-logo.png');

interface ProductData {
    id: string;
    brand: string;
    title: string;
    description?: string;
    price: number;
    image?: v_07a341 | null;

    isXplayShop?: boolean;

    isIak?: boolean;

    iakCategory?: string;
}

const v_426e67 = [
    {
        id: '1',
        brand: '스타벅스',
        title: '아이스 카페 아메리카노T 2잔+부드러운 생크림 카스텔라 모바일쿠폰',
        price: 2000,
        image: v_e98c55,
    },
    {
        id: '2',
        brand: 'Ethereum',
        title: 'Ethereum 교환권',
        description: '최소 30,000 XRUN 이상 교환가능',
        price: 30000,
        image: v_74bda9,
    },
    {
        id: '3',
        brand: 'CU',
        title: 'CU 편의점 기프티콘',
        price: 2000,
        image: v_b236ed,
    },
    {
        id: '4',
        brand: 'Ethereum',
        title: '네이버페이 포인트 1만원',
        price: 30000,
        image: v_da3188,
    },
];

function v_02c692(item: v_20035e): ProductData {

    const v_0622fe = v_8c0b26.thumbnail || v_8c0b26.image;
    const v_74f4a3 = typeof v_0622fe === 'string' && v_0622fe.startsWith('http') ? v_0622fe : null;
    return {
        id: String(v_8c0b26.item),
        brand: 'XRUN',
        title: v_8c0b26.title || '-',
        description: v_8c0b26.description || undefined,
        price: Number(v_8c0b26.priceXrun) || 0,
        image: v_74f4a3 ? { uri: v_74f4a3 } : v_47af4d,
    };
}

const v_4994d5 = 70;

function v_e233cd(v_cd1446): string | null {
    if (!v_cd1446) return null;
    const v_fd5f43 = String(v_cd1446).trim();
    if (!v_fd5f43) return null;
    if (/^https?:\/\//i.test(v_fd5f43)) return v_fd5f43;
    if (v_fd5f43.startsWith('/files/')) {

        const v_389afb = v_fd5f43.slice('/files/'.length);
        return `https://oth-path-f0013c.example.invalid/oth-path${v_389afb}`;
    }
    return v_fd5f43;
}

function v_9bd735(item: v_d62ea7, v_e9cbfb, v_b0e133): ProductData {
    const v_56d99d = typeof v_8c0b26.price === 'number' ? v_8c0b26.price : 0;

    const v_20ff2e = typeof (v_8c0b26 as any).priceKRW === 'number';
    let v_7be02f;
    if (v_20ff2e) {
        v_7be02f = v_56d99d; 
    } else {
        const v_b7ffba = typeof v_e9cbfb === 'number' && v_e9cbfb > 0 ? v_e9cbfb : v_4994d5;

        v_7be02f = Math.round((v_56d99d / v_b7ffba) * 100) / 100;
    }

    const v_364071 = v_e233cd(v_b0e133);
    const v_0158ad = v_364071 ? { uri: v_364071 } : null;
    return {
        id: v_8c0b26.id ?? `g-${v_8c0b26.name ?? ''}`,

        brand: (v_8c0b26 as any).brandName ?? (v_8c0b26 as any).brand ?? '',
        title: v_8c0b26.name ?? '-',

        description: (v_8c0b26 as any).description ?? undefined,
        price: v_7be02f,
        image: v_8c0b26.imageUrl ? { uri: v_e233cd(v_8c0b26.imageUrl) ?? v_8c0b26.imageUrl } : (v_0158ad as any),
        isXplayShop: true,
        isIak: (v_8c0b26 as any).source === 'iak',
        iakCategory: (v_8c0b26 as any).iakCategory ?? (v_8c0b26 as any).category ?? undefined,
    };
}

const v_eaaecf = {
    'oth-user@example.invalid': 'ID',
    'oth-test@example.invalid': 'ID',
};

export const v_10886b = () => {
    console.log('[ShopScreen] ShopScreen 컴포넌트 렌더링됨');
    const { t: v_8d41d7 } = v_772971();
    const { showAlert: v_889fad } = v_4b1173();
    const { setSelectedShopItem: v_d0fbad, selectedShopItem: v_dfe883 } = v_700ef9();
    const [v_11083e, v_94ee83] = v_5ab095<'xrunStore' | 'myItems'>('xrunStore');

    const [v_0f129d, v_a06dd4] = v_5ab095<boolean>(true);
    v_c4deb2(() => {
        let v_2008a4 = false;
        (async () => {
            const v_8f00b9 = await v_de7bac();
            if (v_2008a4 || !v_8f00b9?.data) return;
            const v_2aa951 = v_326be8.OS === 'ios' ? v_8f00b9.data.iosOnShop : v_8f00b9.data.androidOnShop;
            v_a06dd4(v_2aa951 !== 0); 
        })();
        return () => { v_2008a4 = true; };
    }, []);

    const [v_50b846, v_4ff2fa] = v_5ab095<v_d62ea7[]>([]);

    const [v_2bb9f6, v_180395] = v_5ab095<string | null>(null);
    const [v_32c9b7, v_0e5971] = v_5ab095(false);
    const [v_5605ec, v_ad5fd0] = v_5ab095(false);
    const [v_02e6ad, v_33ec67] = v_5ab095<string | null>(null);
    const [v_cd398d, v_d20f1f] = v_5ab095<number | null>(null);
    const [v_837630, v_2f87ed] = v_5ab095(false);
    const [v_1d54f1, v_67ba02] = v_5ab095<number | null>(null);
    const [v_19340b, v_14129c] = v_5ab095(false);
    const [v_7fb877, v_d816a6] = v_5ab095<ProductData[]>([]);
    const [v_a502c3, v_77037a] = v_5ab095(false);

    const [v_ca7424, v_c235bc] = v_5ab095<number>(v_4994d5);

    const [v_b70da2, v_068f20] = v_5ab095<'KR' | 'ID' | null>(null);  
    const [v_ae728d, v_9982dc] = v_5ab095<boolean>(false);

    const [v_d51f37, v_bba8d0] = v_5ab095<boolean>(false);
    const [v_01305e, v_e94174] = v_5ab095<'AUTO' | 'KR' | 'ID'>('AUTO');
    const { navigate: v_9b57fc } = v_a0daa8();

    const v_5536d4 = 'shop:xrunBalance';
    const v_fc87c6 = 'shop:xplayBalance';

    const v_abb08d = v_de06a3(async () => {
        try {
            const v_f24fd5 = await v_e84827.getItem('userData');
            if (!v_f24fd5) return;
            const v_ef7306 = JSON.parse(v_f24fd5);
            const v_660822 = v_ef7306?.member;
            if (v_660822 == null) return;

            v_67ba02((v_ba2215) => {
                if (v_ba2215 == null) v_14129c(true);
                return v_ba2215;
            });
            console.log('[ShopScreen] fetchWalletData(currency=18) 호출 member=', v_660822);
            const v_8f00b9 = await v_4d25ff(Number(v_660822), 7, v_9b57fc);
            const v_ef8ab1 = Array.isArray(v_8f00b9?.data) ? v_8f00b9.data : [];
            const v_b25f51 = v_ef8ab1.find((v_32f7b8) => Number(v_32f7b8?.currency) === 18);
            const v_8decf8 = parseFloat(v_b25f51?.Wamount || v_b25f51?.amount || '0');
            console.log('[ShopScreen] XRUN Polygon 잔액:', v_8decf8);
            const v_3b402b = Number.isFinite(v_8decf8) ? v_8decf8 : null;
            v_67ba02(v_3b402b);
            if (v_3b402b != null) v_e84827.setItem(v_5536d4, String(v_3b402b)).catch(() => {});
        } catch (v_9e86fd) {
            console.warn('[ShopScreen] XRUN 잔액 조회 실패:', v_9e86fd);

        } finally {
            v_14129c(false);
        }
    }, [v_9b57fc]);

    const v_c1e7a4 = v_de06a3(async () => {
        try {
            const v_f24fd5 = await v_e84827.getItem('userData');
            if (!v_f24fd5) {
                v_d20f1f(null);
                return;
            }
            const v_ef7306 = JSON.parse(v_f24fd5);
            const v_660822 = v_ef7306?.member;
            if (v_660822 == null) {
                v_d20f1f(null);
                return;
            }
            v_d20f1f((v_ba2215) => {
                if (v_ba2215 == null) v_2f87ed(true);
                return v_ba2215;
            });
            console.log('[ShopScreen] getAyetPointsBalance 호출 member=', v_660822);
            const v_43c42e = await v_877de8(v_660822, v_9b57fc);
            console.log('[ShopScreen] getAyetPointsBalance 결과:', v_43c42e);
            const v_3b402b = v_43c42e.total_ayet_points ?? null;
            v_d20f1f(v_3b402b);
            if (v_3b402b != null) v_e84827.setItem(v_fc87c6, String(v_3b402b)).catch(() => {});
        } catch (v_9e86fd) {
            console.warn('[ShopScreen] Xplay 잔액 조회 실패:', v_9e86fd);

        } finally {
            v_2f87ed(false);
        }
    }, [v_9b57fc]);

    v_c4deb2(() => {
        let v_2008a4 = false;
        (async () => {
            console.log('[ShopScreen] 잔액 마운트 fetch 시작');
            try {
                const v_f24fd5 = await v_e84827.getItem('userData');
                if (!v_f24fd5) return;
                const v_ef7306 = JSON.parse(v_f24fd5);
                const v_660822 = v_ef7306?.member;
                if (v_660822 == null) return;

                try {
                    const [v_be8dbe, v_ebcf3f] = await Promise.all([
                        v_e84827.getItem(v_5536d4),
                        v_e84827.getItem(v_fc87c6),
                    ]);
                    if (!v_2008a4) {
                        if (v_be8dbe != null) {
                            const v_f4e98d = parseFloat(v_be8dbe);
                            if (Number.isFinite(v_f4e98d)) v_67ba02(v_f4e98d);
                        }
                        if (v_ebcf3f != null) {
                            const v_f4e98d = parseFloat(v_ebcf3f);
                            if (Number.isFinite(v_f4e98d)) v_d20f1f(v_f4e98d);
                        }
                    }
                } catch {}

                const v_38fb16 = await Promise.allSettled([
                    v_4d25ff(Number(v_660822), 7, undefined),
                ]);
                if (v_2008a4) return;
                if (v_38fb16[0].status === 'fulfilled') {
                    const v_ef8ab1 = Array.isArray((v_38fb16[0].value as any)?.data) ? (v_38fb16[0].value as any).data : [];
                    const v_b25f51 = v_ef8ab1.find((v_32f7b8) => Number(v_32f7b8?.currency) === 18);
                    const v_8decf8 = parseFloat(v_b25f51?.Wamount || v_b25f51?.amount || '0');
                    const v_81e2ef = Number.isFinite(v_8decf8) ? v_8decf8 : 0;
                    console.log('[ShopScreen] XRUN Polygon 잔액:', v_81e2ef);
                    v_67ba02(v_81e2ef);
                    v_d20f1f(v_81e2ef);
                    v_e84827.setItem(v_5536d4, String(v_81e2ef)).catch(() => {});
                    v_e84827.setItem(v_fc87c6, String(v_81e2ef)).catch(() => {});
                } else {
                    console.warn('[ShopScreen] Polygon 잔액 실패:', v_38fb16[0].reason);
                }
            } catch (v_9e86fd) {
                console.warn('[ShopScreen] 잔액 마운트 fetch 에러:', v_9e86fd);
            } finally {
                if (!v_2008a4) {
                    v_2f87ed(false);
                    v_14129c(false);
                }
            }
        })();
        return () => { v_2008a4 = true; };
    }, []);

    v_c4deb2(() => {

    }, []);

    const v_4bfa33 = 'shopGpsCountry';
    const v_447733 = 30 * 60 * 1000; 
    const v_add9f8 = v_de06a3(async () => {

        try {
            const v_f24fd5 = await v_e84827.getItem('userData');
            if (v_f24fd5) {
                const v_e0c7e8 = String(JSON.parse(v_f24fd5)?.email ?? '').trim().toLowerCase();
                const v_9bfd73 = v_eaaecf[v_e0c7e8];
                if (v_9bfd73) {
                    v_068f20(v_9bfd73);
                    v_9982dc(false);
                    console.log('[ShopScreen] 이메일 강제 국가:', v_e0c7e8, '→', v_9bfd73);
                    return;
                }
            }
        } catch {}
        if (v_01305e !== 'AUTO') {
            v_068f20(v_01305e);
            v_9982dc(false);
            return;
        }

        try {
            const v_e2a6a6 = await v_e84827.getItem(v_4bfa33);
            if (v_e2a6a6) {
                const v_8decf8 = JSON.parse(v_e2a6a6);
                if (v_8decf8?.country && v_8decf8?.ts && (Date.now() - v_8decf8.ts) < v_447733) {
                    v_068f20(v_8decf8.country === 'ID' ? 'ID' : 'KR');
                    v_9982dc(false);
                    console.log('[ShopScreen] GPS country cache hit:', v_8decf8.country, '(age', Math.round((Date.now() - v_8decf8.ts)/1000), 's)');
                    return;
                }
            }
        } catch {  }
        try {
            const v_d60769 = await v_8a44cb.getForegroundPermissionsAsync();
            let v_b6d66b = v_d60769.granted;
            if (!v_b6d66b) {
                const v_309144 = await v_8a44cb.requestForegroundPermissionsAsync();
                v_b6d66b = v_309144.granted;
            }
            if (!v_b6d66b) {
                v_9982dc(true);
                v_068f20('KR');
                return;
            }
            v_9982dc(false);
            const v_9e7a9d = await v_8a44cb.getLastKnownPositionAsync({ maxAge: 60_000, requiredAccuracy: 1000 })
                ?? await v_8a44cb.getCurrentPositionAsync({ accuracy: v_8a44cb.Accuracy.Balanced });
            if (!v_9e7a9d?.coords) { v_068f20('KR'); return; }
            const v_c53393 = await v_8a44cb.reverseGeocodeAsync({ latitude: v_9e7a9d.coords.latitude, longitude: v_9e7a9d.coords.longitude }).catch(() => []);
            const v_fb024c = (v_c53393?.[0]?.isoCountryCode ?? '').toUpperCase();
            const v_36caa3 = v_fb024c === 'ID' ? 'ID' : 'KR';
            v_068f20(v_36caa3);
            console.log('[ShopScreen] GPS country detected:', v_fb024c, '→', v_36caa3);

            try {
                await v_e84827.setItem(v_4bfa33, JSON.stringify({ country: v_36caa3, ts: Date.now() }));
            } catch {  }
        } catch (v_9e86fd) {
            console.warn('[ShopScreen] GPS detect failed, fallback KR:', v_9e86fd);
            v_9982dc(true);
            v_068f20('KR');
        }
    }, [v_01305e]);

    const v_f61b49 = v_de06a3(async () => {
        v_33ec67(null);

        const v_09dafd = v_b70da2 === 'ID' ? '/getIakActiveGoods' : '/getGiftishowActiveGoods';
        try {
            const v_9f42a4 = (await import('../services')).createAxiosInstance();

            const v_c6f7a9 = (() => {
                try {
                    const v_ceb55a = (globalThis as any)?.__userData;
                    return (v_ceb55a?.member != null) ? Number(v_ceb55a.member) : undefined;
                } catch { return undefined; }
            })();

            let v_1644fa = {};
            if (typeof v_c6f7a9 === 'number' && Number.isFinite(v_c6f7a9)) {
                v_1644fa = { member: v_c6f7a9 };
            } else {
                try {
                    const v_e84827 = (await import('bkjbgtcoyuizqwgwtnaxmfkyvlqwevapsqmanbsnv')).default;
                    const v_5dd688 = await v_e84827.getItem('userData');
                    if (v_5dd688) {
                        const v_f21c33 = JSON.parse(v_5dd688);
                        if (v_f21c33?.member != null) v_1644fa = { member: Number(v_f21c33.member) };
                    }
                } catch {  }
            }
            const v_8f00b9 = await v_9f42a4.post(v_09dafd, v_1644fa);
            const v_479f05 = Array.isArray(v_8f00b9.data?.data?.list) ? v_8f00b9.data.data.list as any[] : [];

            v_180395(typeof v_8f00b9.data?.data?.default_image === 'string' ? v_8f00b9.data.data.default_image : null);

            const v_ef8ab1 = v_479f05.map((v_206b88) => ({
                id: v_206b88.goods_code,
                name: v_206b88.goods_name,
                brand: v_206b88.brand_name,
                price: Number(v_206b88.xplay_points ?? 0),    
                priceKRW: Number(v_206b88.real_price ?? 0),
                imageUrl: v_206b88.goods_image,

                source: v_b70da2 === 'ID' ? 'iak' : 'kr_giftishow',

                iakCategory: v_b70da2 === 'ID' ? (v_206b88.category ?? null) : null,

                description: typeof v_206b88.description === 'string' ? v_206b88.description : undefined,
            }));
            v_4ff2fa(v_ef8ab1 as any);
            console.log('[Xplay Shop] DB 활성 상품:', v_ef8ab1.length, '건');
            if (v_ef8ab1.length === 0) v_33ec67('등록된 기프티콘 상품이 없습니다.');
        } catch (v_9e86fd) {

            console.warn('[Xplay Shop] 백엔드 호출 실패:', v_9e86fd);
            v_33ec67('기프티콘 목록을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.');
            v_4ff2fa([]);
        }
    }, [v_b70da2]);

    const v_d0991f = v_de06a3(async () => {
        try {
            const v_e2a6a6 = await v_e84827.getItem('xrungopaxprice');
            if (v_e2a6a6) {
                const v_8decf8 = JSON.parse(v_e2a6a6) as { data?: { gopaxPrice?: number } };
                const v_e2a85c = v_8decf8?.data?.gopaxPrice;
                if (typeof v_e2a85c === 'number' && v_e2a85c > 0) v_c235bc(v_e2a85c);
            }
        } catch {

        }
        try {
            const v_43c42e = await v_dd87bc(v_9b57fc);
            const v_e2a85c = v_43c42e?.data?.gopaxPrice;
            if (typeof v_e2a85c === 'number' && v_e2a85c > 0) {
                v_c235bc(v_e2a85c);
                await v_e84827.setItem('xrungopaxprice', JSON.stringify(v_43c42e));
                return;
            }
        } catch (v_9e86fd) {
            console.warn('[ShopScreen] 고팍스 XRUN 가격 API 실패:', v_9e86fd);
        }
        try {
            const v_fd5f43 = await v_e84827.getItem('xrungopaxprice');
            if (v_fd5f43) {
                const v_8decf8 = JSON.parse(v_fd5f43) as { data?: { gopaxPrice?: number } };
                const v_e2a85c = v_8decf8?.data?.gopaxPrice;
                if (typeof v_e2a85c === 'number' && v_e2a85c > 0) {
                    v_c235bc(v_e2a85c);
                    return;
                }
            }
        } catch {

        }
    }, [v_9b57fc]);

    v_c4deb2(() => {
        if (v_11083e === 'xrunStore') {
            void v_add9f8();
        }
    }, [v_11083e, v_add9f8]);

    v_c4deb2(() => {
        if (v_11083e === 'xrunStore' && v_b70da2 !== null) {
            v_0e5971(true);
            void v_d0991f();
            v_f61b49().finally(() => v_0e5971(false));
        }
    }, [v_11083e, v_b70da2, v_f61b49, v_d0991f]);

    const v_f80453 = v_de06a3(() => {
        v_ad5fd0(true);
        Promise.all([v_f61b49(), v_c1e7a4(), v_d0991f()]).finally(() => v_ad5fd0(false));
    }, [v_f61b49, v_c1e7a4, v_d0991f]);

    v_c4deb2(() => {
        if (v_dfe883 && (v_dfe883 as any).shopTab) {
            v_94ee83('xrunStore');
            v_d0fbad(undefined);
        }
    }, [v_dfe883, v_d0fbad]);
    const [v_61d92f, v_f10880] = v_5ab095<boolean>(false);
    const [v_5d756f, v_a563de] = v_5ab095<string>('');

    const v_734b9d = v_de06a3(async () => {
        try {
            const v_f24fd5 = await v_e84827.getItem('userData');
            if (!v_f24fd5) return;
            const v_ef7306 = JSON.parse(v_f24fd5);
            const v_660822 = v_ef7306?.member;
            if (v_660822 == null) return;
            const v_8f00b9 = await v_81c40d(String(v_660822));
            if (v_8f00b9.status === 'success' && v_8f00b9.data) {
                v_d816a6(v_8f00b9.data.map(v_02c692));
            }
        } catch (v_49263d) {
            console.error('[ShopScreen] XRUN Store 상품 로드 실패:', v_49263d);
        }
    }, []);

    v_c4deb2(() => {
        if (v_11083e === 'xrunStore') {
            v_abb08d();
            v_734b9d();
        }
    }, [v_11083e, v_abb08d, v_734b9d]);

    const v_bcfa24 = v_700696.get('window').width;
    const v_3af450 = v_df9f57(() => {
        const v_d409bb = 16;
        const v_3c3231 = 8;
        const v_2f5c5c = v_bcfa24 - v_d409bb * 2;
        return (v_2f5c5c - v_3c3231) / 2;
    }, [v_bcfa24]);

    const v_f523cd = v_df9f57(
        () => v_50b846.map((v_8c0b26) => v_9bd735(v_8c0b26, v_ca7424, v_2bb9f6)),
        [v_50b846, v_ca7424, v_2bb9f6],
    );

    const v_cb1f8e = v_de06a3((v_ef8ab1): ProductData[] => {
        const v_ab6401 = v_5d756f.trim().toLowerCase();
        if (!v_ab6401) return v_ef8ab1;
        return v_ef8ab1.filter((v_e2a85c) => {
            const v_a2e3a2 = `${v_e2a85c.brand || ''} ${v_e2a85c.title || ''} ${v_e2a85c.description || ''}`.toLowerCase();
            return v_a2e3a2.includes(v_ab6401);
        });
    }, [v_5d756f]);

    const v_41d7ed = v_df9f57(() => v_cb1f8e(v_7fb877), [v_cb1f8e, v_7fb877]);
    const v_eb6490 = v_df9f57(() => v_cb1f8e(v_f523cd), [v_cb1f8e, v_f523cd]);
    const v_259393 = v_41d7ed.length + v_eb6490.length > 0;

    const v_1c4d31 = v_df9f57(
        () => [
            { label: 'XRUN Store', value: 'xrunStore' },
            { label: 'My Items', value: 'myItems' },
        ] as const,
        [],
    );

    const v_42b5ed = (value: typeof v_1c4d31[number]['value']) => {
        if (v_3b402b === 'myItems') {
            v_9b57fc(v_ce4741.shopMyItems);
            return;
        }
        v_94ee83(v_3b402b);
    };

    const v_8d97ed = (v_01bee9) => {

        const v_983c87 = {
            id: v_01bee9.id,
            title: v_01bee9.title,
            priceLabel: `${v_01bee9.price.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`,
            image: v_01bee9.image,
            detailTotal: '',
            brand: v_01bee9.brand,
            description: v_01bee9.description,
            isXrun: v_01bee9.brand === 'XRUN',
            shopTab: v_01bee9.isXplayShop ? ('xplayShop' as const) : undefined,

            isIak: v_01bee9.isIak ?? false,
            iakCategory: v_01bee9.iakCategory ?? null,
        };
        v_d0fbad(v_983c87 as any);
        v_9b57fc(v_ce4741.shopProductDetail);
    };

    const v_dfaad1 = (v_01bee9) => {
        v_889fad(v_8d41d7('screens.shop.purchaseConfirmTitle'), v_8d41d7('screens.shop.purchaseConfirmMessage', { title: v_01bee9.title }), [
            { text: v_8d41d7('screens.shop.cancel') },
            { text: v_8d41d7('screens.shop.purchase'), onPress: () => console.log('구매:', v_01bee9.id) },
        ]);
    };

    const [v_23faa2, v_689f28] = v_5ab095<Set<string>>(new Set());

    const v_80b207 = (v_01bee9, v_80e8c0 = false) => {
        const v_2141e0 = v_01bee9.brand === 'Ethereum' && v_01bee9.description;

        const v_fa78fb = v_01bee9.brand === 'XRUN' || v_01bee9.isXplayShop === true;

        const v_419eb6 = v_01bee9.image && typeof v_01bee9.image === 'object' && 'uri' in v_01bee9.image;
        const v_f3e29a = v_419eb6 && v_23faa2.has(v_01bee9.id);
        const v_fafc7f = v_f3e29a ? null : v_01bee9.image;
        const v_01a739 = !!v_fafc7f;
        const v_965a80 = (v_01bee9.title || '').trim();
        const v_0a3a45 = v_965a80.length > 0 && v_965a80 !== '-';
        if (!v_01a739 && !v_0a3a45) {
            return null;
        }

        return (
            <TouchableOpacity testID={v_5401ae.shop.productClick}
                key={v_01bee9.id}
                style={[v_d81136.productCard, { width: v_3af450 }]}
                onPress={() => v_8d97ed(v_01bee9)}
                activeOpacity={0.8}
            >
                <View style={[
                    v_d81136.productImageContainer,
                    v_2141e0 && v_d81136.productImageContainerEthereum
                ]}>
                    {v_01a739 ? (
                        <Image
                            source={v_fafc7f as v_07a341}

                            style={{ width: '80%', height: '80%', borderRadius: 8, alignSelf: 'center', marginTop: '10%' }}
                            resizeMode="contain"
                            onError={() => {
                                if (v_419eb6) {
                                    v_689f28(v_ba2215 => new Set(v_ba2215).add(v_01bee9.id));
                                }
                            }}
                        />
                    ) : null}
                    {v_2141e0 && v_01bee9.description && (
                        <View style={v_d81136.imageDescriptionOverlay}>
                            <Text testID={v_5401ae.shop.descriptionLabel} style={v_d81136.imageDescriptionText}>{v_01bee9.description}</Text>
                        </View>
                    )}
                </View>
                <View style={v_d81136.productInfo}>
                    <Text style={v_d81136.productBrand}>{v_01bee9.brand || (v_01bee9.isIak ? v_8d41d7('screens.shop.iakBrand') : v_8d41d7('screens.shop.giftBrand'))}</Text>
                    <Text testID={v_5401ae.shop.titleLabel} style={v_d81136.productTitle} numberOfLines={2}>
                        {v_0a3a45 ? v_965a80 : ''}
                    </Text>
                    {}
                    <View style={v_d81136.productFooter}>
                        <Text style={v_d81136.priceText}>{v_01bee9.price.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 2 })} XRUN</Text>
                        {v_80e8c0 && (
                            <TouchableOpacity
                                style={v_d81136.purchaseButton}
                                onPress={() => v_dfaad1(v_01bee9)}
                                activeOpacity={0.8}
                            >
                                <Text style={v_d81136.purchaseButtonText}>{v_8d41d7('screens.shop.purchase')}</Text>
                            </TouchableOpacity>
                        )}
                    </View>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <SafeView style={v_d81136.container} backgroundColor="#F8FAFC">
            <Header
                title={v_8d41d7('screens.shop.title')}
                rightComponent={
                    <TouchableOpacity
                        onPress={() => {
                            const v_a448ad = !v_61d92f;
                            v_f10880(v_a448ad);
                            if (!v_a448ad) v_a563de('');
                        }}
                        activeOpacity={0.7}
                        style={v_d81136.searchButton}
                    >
                        <Feather name={v_61d92f ? 'x' : 'search'} size={20} color="#007aff" />
                    </TouchableOpacity>
                }
            />
            <View style={v_d81136.contentContainer}>
                {}
                {v_11083e === 'xrunStore' && v_0f129d && (
                    <View style={v_d81136.balanceCardWrapper}>
                        <LinearGradient
                            colors={['#FFFFFF', '#F9FAFB', '#FFFFFF']}
                            locations={[0, 0.5, 1]}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={v_d81136.balanceCard}
                        >
                            <Image source={v_10a702} style={v_d81136.balanceBlurRight} resizeMode="cover" />
                            <View style={v_d81136.balanceContent}>
                                <View style={v_d81136.balanceLeft}>
                                    <Text style={v_d81136.balanceLabel}>{v_8d41d7('screens.shop.myBalance')}</Text>
                                    <View style={v_d81136.balanceAmountRow}>
                                        <View style={[v_d81136.balanceXplayIconContainer, v_d81136.balanceXrunIconContainer]}>
                                            <Image
                                                source={v_33c40c}
                                                style={v_d81136.balanceXplayIcon}
                                                resizeMode="contain"
                                            />
                                        </View>
                                        <Text style={v_d81136.balanceAmount}>{v_19340b ? '...' : v_1d54f1 == null ? '-' : v_1d54f1.toLocaleString()}</Text>
                                    </View>
                                </View>
                                <View style={v_d81136.xrunTag}>
                                    <Text style={v_d81136.xrunTagText}>XRUN</Text>
                                </View>
                            </View>
                        </LinearGradient>
                    </View>
                )}

                {}
                <SegmentedControl
                    options={v_1c4d31}
                    value={v_11083e}
                    onChange={v_42b5ed}
                    containerStyle={v_d81136.segmented}
                    hideIndicator={true}
                />

                {}
                {v_61d92f && v_0f129d && (
                    <View style={v_d81136.searchBar}>
                        <Feather name="search" size={18} color="#0296f2" />
                        <TextInput testID={v_5401ae.shop.searchQueryInput}
                            placeholder="Search"
                            placeholderTextColor="#bcbec4"
                            style={v_d81136.searchInput}
                            value={v_5d756f}
                            onChangeText={v_a563de}
                            autoCapitalize="none"
                            autoCorrect={false}
                            returnKeyType="search"
                        />
                    </View>
                )}

                {}
                <SafeScrollView
                    showsVerticalScrollIndicator={false}
                    showBottomBackground={false}
                    backgroundColor="transparent"
                    disableBottomPadding={true}
                    refreshControl={
                        v_11083e === 'xrunStore' ? (
                            <RefreshControl refreshing={v_5605ec} onRefresh={v_f80453} colors={[v_1bfbd0.buttonPrimary]} />
                        ) : undefined
                    }
                >
                    {v_11083e === 'xrunStore' ? (
                        !v_0f129d ? (

                            <View style={v_d81136.shopDisabledContainer}>
                                <Image source={v_33c40c} style={v_d81136.shopDisabledLogo} />
                                <Text style={v_d81136.shopDisabledTitle}>XRUN</Text>
                                <Text style={v_d81136.shopDisabledBody}>
                                    {v_8d41d7('screens.shop.disabled.intro') ||
                                        '누구나 참여할 수 있는\n에어드랍 광고 플랫폼으로 혜택을 받아보세요.\n\n일상에서 즐기는 AR XRUN 미션!\nXRUN 광고 플랫폼은 내 주변에 노출되는 광고 미션을 수행하고\n리워드를 받는 보상형 광고 플랫폼입니다.'}
                                </Text>
                                <TouchableOpacity
                                    onPress={() => v_f2c756.openURL('https://www.xrun.run')}
                                    activeOpacity={0.8}
                                    style={v_d81136.shopDisabledCta}
                                >
                                    <Text style={v_d81136.shopDisabledCtaText}>
                                        {v_8d41d7('screens.shop.disabled.cta') || '홈페이지 바로가기'}
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        ) : (
                        <>
                            {

}

                            {}
                            {v_ae728d && (
                                <TouchableOpacity
                                    onPress={async () => {
                                        const v_309144 = await v_8a44cb.requestForegroundPermissionsAsync();
                                        if (v_309144.granted) {
                                            v_068f20(null); 
                                        } else {

                                            v_f2c756.openSettings();
                                        }
                                    }}
                                    activeOpacity={0.8}
                                    style={v_d81136.gpsBanner}
                                >
                                    <Feather name="map-pin" size={16} color="#92400e" />
                                    <Text style={v_d81136.gpsBannerText}>
                                        {v_8d41d7('screens.shop.iak.gpsBanner')}
                                    </Text>
                                </TouchableOpacity>
                            )}
                            {v_32c9b7 && !v_5605ec ? (
                                <View style={v_d81136.loadingContainer}>
                                    <ActivityIndicator size="small" color={v_1bfbd0.buttonPrimary} />
                                    <Text style={v_d81136.loadingText}>{v_8d41d7('screens.shop.loadingGiftList')}</Text>
                                </View>
                            ) : v_02e6ad ? (
                                <View style={v_d81136.errorContainer}>
                                    <Text testID={v_5401ae.shop.errorLabel} style={v_d81136.errorText}>{v_02e6ad}</Text>
                                </View>
                            ) : v_5d756f.trim() && !v_259393 ? (
                                <View style={v_d81136.errorContainer}>
                                    <Text style={v_d81136.noResultText}>"{v_5d756f.trim()}"에 대한 검색 결과가 없습니다.</Text>
                                </View>
                            ) : (
                                <View style={v_d81136.productGrid}>
                                    {v_41d7ed.map((v_01bee9) => v_80b207(v_01bee9, false))}
                                    {v_eb6490.map((v_01bee9) => v_80b207(v_01bee9, false))}
                                </View>
                            )}
                        </>
                        )
                    ) : (
                        <View style={v_d81136.emptyContainer}>
                            <Text style={v_d81136.emptyText}>My Items는 별도 화면에서 확인하실 수 있습니다.</Text>
                        </View>
                    )}
                </SafeScrollView>
            </View>
            {}
            {v_11083e !== 'xplayShop' ? (
                <View style={v_d81136.taboolaContainer}>
                    <TaboolaBanner placementType="shop" />
                </View>
            ) : null}
        </SafeView>
    );
};

const v_d81136 = v_472849.create({
    container: {
        ...v_a61db3.container,
    },
    contentContainer: {
        flex: 1,
        ...v_a61db3.contentContainer,
        paddingHorizontal: 0,
        paddingBottom: 0,
    },
    searchButton: {
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    searchButtonText: {
        fontSize: v_843035.size.small,
        fontFamily: 'Roboto-Regular',
        color: '#007aff',
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 14,
        borderWidth: 1,
        borderColor: '#ededed',
        backgroundColor: '#ffffff',
        paddingHorizontal: 14,
        paddingVertical: 6,
        marginHorizontal: 16,
        marginBottom: 20,
        shadowColor: '#182b78',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 3.84,
        elevation: 5,
    },
    searchInput: {
        flex: 1,
        marginLeft: 8,
        fontSize: v_843035.size.msmall,
        fontFamily: 'Roboto-Regular',
        color: '#1a2e35',
    },
    balanceCardWrapper: {
        marginHorizontal: 16,
        marginBottom: 16,
        position: 'relative',
    },
    balanceCard: {
        height: 100,
        borderRadius: 16,
        borderWidth: 1.108,
        borderColor: '#E5E7EB',
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.1,
        shadowRadius: 15,
        elevation: 5,
    },
    balanceBlurRight: {
        position: 'absolute',
        right: -10,
        top: -20,
        width: 170,
        height: 170,
        borderRadius: 37170400,
        opacity: 1,
    },
    balanceContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: v_9b1a04.large,
        height: '100%',
    },
    balanceLeft: {
        flex: 1,
    },
    balanceLabel: {
        fontSize: 12,
        fontFamily: 'Roboto-Medium',
        color: '#6a7282',
        marginBottom: 4,
    },
    balanceAmountRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    balanceXplayIconContainer: {
        width: 28,
        height: 28,
        borderRadius: 17,
        borderWidth: 1.108,
        borderColor: '#e5e7eb',
        backgroundColor: '#ffffff',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    balanceXplayIcon: {
        width: 28,
        height: 28,
    },
    balanceXrunIconContainer: {
        backgroundColor: '#171c2d',
    },
    balanceAmount: {
        fontSize: 24,
        fontFamily: 'Roboto-SemiBold',
        color: '#343a5a',
        letterSpacing: -0.75,
    },
    xplayTag: {
        backgroundColor: '#00d4ff',
        paddingHorizontal: 8,
        paddingVertical: 5,
        borderRadius: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 3,
        position: 'absolute',
        right: 14,
        top: 14,
        borderWidth: 1,
        borderColor: '#00d4ff',
    },
    xplayTagText: {
        fontSize: 12,
        fontFamily: 'Roboto-Bold',
        color: '#343a5a',
    },
    xrunTag: {
        backgroundColor: '#ffdc04',
        paddingHorizontal: 8,
        paddingVertical: 5,
        borderRadius: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 3,
        position: 'absolute',
        right: 14,
        top: 14,
        borderWidth: 1,
        borderColor: '#ffdc04',
    },
    xrunTagText: {
        fontSize: 12,
        fontFamily: 'Roboto-Bold',
        color: '#1e3a5f',
    },
    segmented: {
        marginBottom: v_9b1a04.large,
        marginHorizontal: 16,
    },
    productGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: 16,
        gap: 8,
        rowGap: 0,
    },
    productCard: {
        backgroundColor: '#ffffff',
        borderRadius: 14,
        borderWidth: 1.108,
        borderColor: '#e5e7eb',
        overflow: 'hidden',
        marginBottom: 8,
        minHeight: 255, 

    },
    productImageContainer: {
        width: '100%',

        aspectRatio: 1,
        borderBottomWidth: 1.108,
        borderBottomColor: '#e2e2e2',
        backgroundColor: '#ffffff',
        overflow: 'hidden',
        position: 'relative',
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8,
    },
    productImageContainerEthereum: {
        backgroundColor: '#f2f2f2',
    },
    productImage: {

        width: '100%',
        height: '100%',
    },
    imageDescriptionOverlay: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        paddingHorizontal: 8,
        paddingVertical: 4,
    },
    imageDescriptionText: {
        fontSize: 10,
        fontFamily: 'Roboto-Regular',
        color: '#ffffff',
    },
    productInfo: {
        padding: 12,
        flex: 1,
        justifyContent: 'space-between',
    },
    productBrand: {
        fontSize: 12,
        fontFamily: 'Roboto-SemiBold',
        color: '#6a7282',
        marginBottom: 2,
    },
    productTitle: {

        fontSize: 13,
        fontFamily: 'Roboto-Medium',
        color: '#101828',
        marginBottom: 6,
        lineHeight: 18,
    },
    productFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 4,

    },
    priceContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    xplayIconContainer: {
        width: 24,
        height: 24,
        borderRadius: 14,
        borderWidth: 1.108,
        borderColor: '#e5e7eb',
        backgroundColor: '#ffffff',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    xplayIcon: {
        width: 24,
        height: 24,
    },
    xrunIcon: {
        width: 24,
        height: 24,
    },
    priceText: {

        fontSize: 18,
        fontFamily: 'Roboto-Bold',
        color: '#111827',
        letterSpacing: -0.4,
    },
    purchaseButton: {
        backgroundColor: '#ffdc04',
        borderRadius: 5,
        paddingHorizontal: 16,
        paddingVertical: 7,
        marginLeft: 'auto',
    },
    purchaseButtonText: {
        fontSize: 12,
        fontFamily: 'Roboto-Bold',
        color: '#343a5a',
        textAlign: 'center',
    },
    devCountryRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginHorizontal: 16,
        marginTop: 8,
        paddingVertical: 6,
        paddingHorizontal: 10,
        backgroundColor: '#1f2937',
        borderRadius: 6,
        flexWrap: 'wrap',
    },
    devCountryLabel: {
        fontSize: 11,
        color: '#9ca3af',
        fontFamily: 'Roboto-Bold',
    },
    devCountryChip: {
        paddingVertical: 3,
        paddingHorizontal: 8,
        borderRadius: 4,
        backgroundColor: '#374151',
    },
    devCountryChipActive: {
        backgroundColor: '#3b82f6',
    },
    devCountryChipText: {
        fontSize: 11,
        color: '#d1d5db',
        fontFamily: 'Roboto-Medium',
    },
    devCountryChipTextActive: {
        color: '#fff',
        fontFamily: 'Roboto-Bold',
    },
    devCountryCurrent: {
        marginLeft: 'auto',
        fontSize: 10,
        color: '#fbbf24',
        fontFamily: 'Roboto-Regular',
    },
    gpsBanner: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginHorizontal: 16,
        marginTop: 8,
        marginBottom: 12,
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderRadius: 8,
        backgroundColor: '#fef3c7',
        borderWidth: 1,
        borderColor: '#fbbf24',
    },
    gpsBannerText: {
        flex: 1,
        fontSize: v_843035.size.msmall,
        fontFamily: 'Roboto-Regular',
        color: '#92400e',
    },
    loadingContainer: {
        paddingVertical: 40,
        alignItems: 'center',
        gap: 12,
    },
    loadingText: {
        fontSize: v_843035.size.msmall,
        fontFamily: 'Roboto-Regular',
        color: '#6a7282',
    },
    errorContainer: {
        paddingVertical: 40,
        paddingHorizontal: 16,
        alignItems: 'center',
    },
    errorText: {
        fontSize: v_843035.size.msmall,
        fontFamily: 'Roboto-Regular',
        color: '#b91c1c',
        textAlign: 'center',
    },
    noResultText: {
        fontSize: v_843035.size.msmall,
        fontFamily: 'Roboto-Regular',
        color: '#8e9bae',
        textAlign: 'center',
    },
    emptyContainer: {
        paddingVertical: 40,
        alignItems: 'center',
        paddingHorizontal: 16,
    },
    emptyText: {
        fontSize: v_843035.size.msmall,
        fontFamily: 'Roboto-Regular',
        color: '#7d7e83',
    },

    shopDisabledContainer: {
        paddingVertical: 60,
        paddingHorizontal: 32,
        alignItems: 'center',
        gap: 16,
    },
    shopDisabledLogo: {
        width: 96,
        height: 96,
        marginBottom: 8,
    },
    shopDisabledTitle: {
        fontSize: 22,
        fontFamily: 'Roboto-Bold',
        color: v_1bfbd0.text,
    },
    shopDisabledBody: {
        fontSize: v_843035.size.msmall,
        fontFamily: 'Roboto-Regular',
        color: '#5a6778',
        textAlign: 'center',
        lineHeight: 22,
        marginBottom: 12,
    },
    shopDisabledCta: {
        paddingVertical: 12,
        paddingHorizontal: 28,
        borderRadius: 24,
        backgroundColor: v_1bfbd0.buttonPrimary,
    },
    shopDisabledCtaText: {
        fontSize: v_843035.size.small,
        fontFamily: 'Roboto-Bold',
        color: '#FFFFFF',
    },
    taboolaContainer: {
        borderWidth: 2,
        borderColor: '#ededed',
        marginTop: 10,
    },
});
