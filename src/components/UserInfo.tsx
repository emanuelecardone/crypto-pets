import { Box, Typography } from "@mui/material";
import "./userinfo.css";
import { useApp } from "../context/AppContext";
import { useTranslation } from "react-i18next";
import { formatNumber } from "../utilities/formatNumber";

const UserInfo = () => {
  const {
    userWallet,
    userGems,
    userUpgrades: {
      extraGold,
      extraGems,
      rebirths: { currentRebirth },
    },
    currentInteractiveTutorial,
    interactiveTutorialFinished,
    userEarnings,
    userGemsEarnings,
  } = useApp();

  const { t } = useTranslation();

  return (
    <Box
      className="userinfo"
      sx={{
        backgroundColor: "background.paper",
        p: { xs: 1, md: 2 },
        overflowY: "auto",
      }}
    >
      <Typography
        variant="h3"
        sx={{ color: "secondary.main", display: { xs: "none", md: "block" } }}
      >
        {t("home.userInfo.userInfo")}
      </Typography>
      <Box
        className="userinfocontent"
        sx={{ textAlign: "center", color: "primary.main" }}
      >
        <Typography
          variant="h4"
          sx={{
            zIndex:
              !interactiveTutorialFinished && currentInteractiveTutorial == 0
                ? 120000
                : 1,
            backgroundColor:
              !interactiveTutorialFinished && currentInteractiveTutorial == 0
                ? "white"
                : "transparent",
          }}
        >
          {t("home.userInfo.cash")}: {formatNumber(userWallet)} $
        </Typography>
        <Typography variant="h4">
          {t("home.userInfo.gems")}: {formatNumber(userGems)}
        </Typography>
        <Typography variant="h4">
          {t("home.userInfo.cashEarnings")}: {formatNumber(userEarnings)} $/s
        </Typography>
        <Typography variant="h4">
          {t("home.userInfo.gemsEarnings")}: {formatNumber(userGemsEarnings)} $/s
        </Typography>
        <Typography variant="h4">
          {t("home.userInfo.cashBonus")}: +{extraGold.currentBonus}%
        </Typography>
        <Typography variant="h4">
          {t("home.userInfo.gemsBonus")}: +{extraGems.currentBonus}%
        </Typography>
        <Typography variant="h4">
          {t("home.userInfo.rebirths")}: {currentRebirth}
        </Typography>
      </Box>
    </Box>
  );
};

export default UserInfo;
