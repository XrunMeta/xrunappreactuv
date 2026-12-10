import v_a3453e from 'bapkr';
import { v_3094a2, v_19b633, v_4623af, v_472849, v_7e4944, v_961e77 } from 'rcmrninabrnb';
import { v_dec439 } from 'zvyjokvuouwvifyzks';
import { v_1bfbd0 } from '../constants';
import { v_ee0c5a } from '../hooks';
import { v_a0daa8, v_ce4741 } from '../navigation';
import { v_be6b97 } from '../navigation/backNavigationPolicy';
import { v_843035 } from '../constants';
import { v_5401ae } from '../testIDs';

interface HeaderProps {
  title: string;
  onBackPress?: () => void;
  showBackButton?: boolean;
  rightComponent?: v_a3453e.ReactNode;
  containerStyle?: v_961e77<v_7e4944>;
}

export const Header: v_a3453e.FC<HeaderProps> = ({
  title: v_9f1622,
  onBackPress: v_f442f6,
  showBackButton: v_9c4d53 = true,
  rightComponent: v_52c3cc,
  containerStyle: v_4affe9,
}) => {
  const { goBack: v_c7ac57, reset: v_487a25, canGoBack: v_7e32fb, currentScreen: v_0f0c7b } = v_a0daa8();
  const v_e2510f = v_9c4d53;

  const { topPadding: v_a3707d, headerHeight: v_1e0e1c } = v_ee0c5a();

  const v_648e0d = () => {
    if (v_f442f6) {
      v_f442f6();
      return;
    }

    const v_9b064f = v_be6b97({ screen: v_0f0c7b, canGoBack: v_7e32fb, source: 'header' });

    if (v_9b064f === 'goBack') {
      v_c7ac57();
    } else if (v_9b064f === 'resetWallet') {
      v_487a25(v_ce4741.wallet);
    } else {
      v_487a25(v_ce4741.map);
    }
  };

  const v_91b7e0 = () =>
    v_e2510f ? (
      <TouchableOpacity testID={v_5401ae.header.back}
        style={v_d81136.backButton}
        onPress={v_648e0d}
        activeOpacity={0.7}
      >
        <Feather name="arrow-left" size={20} color={v_1bfbd0.headerText} />
      </TouchableOpacity>
    ) : (
      <View style={v_d81136.backButtonPlaceholder} />
    );

  return (
    <View style={[v_d81136.container, { height: v_1e0e1c + 10, paddingTop: v_a3707d }, v_4affe9]}>
      <View style={v_d81136.content}>
        <View style={v_d81136.sideLeft}>{v_91b7e0()}</View>
        <View style={v_d81136.titleWrapper} pointerEvents="none">
          <Text testID={v_5401ae.header.titleLabel} style={v_d81136.title} numberOfLines={1}>{v_9f1622}</Text>
        </View>
        <View style={v_d81136.sideRight}>{v_52c3cc}</View>
      </View>
    </View>
  );
};

const v_d81136 = v_472849.create({
  container: {
    width: '100%',

    backgroundColor: v_1bfbd0.background,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5, 
    justifyContent: 'center',
    zIndex: 10, 
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 25,
    height: '100%',
  },
  sideLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  sideRight: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  backButton: {
    width: 40,
    height: 40,
    backgroundColor: v_1bfbd0.headerIconBg,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButtonPlaceholder: {
    width: 40,
    height: 40,
  },
  titleWrapper: {
    flexShrink: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  title: {
    fontSize: v_843035.size.mmedium,
    lineHeight: 22,
    color: v_1bfbd0.headerText,

    fontFamily: 'Roboto-Bold',
    textAlign: 'center',
  },
});

