import {
  Box,
  Button,
  Grow,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { Pet } from "../types/pets";
import NewPet from "./NewPet";
import { useApp } from "../context/AppContext";
import { Dispatch, SetStateAction } from "react";
import { useTranslation } from "react-i18next";
import { formatNumber } from "../utilities/formatNumber";

type Props = {
  pet: Pet;
  alreadyOwned: boolean;
  display: string;
  setDisplay: Dispatch<SetStateAction<string>>;
  interactiveTutorialStep: number;
  setInteractiveTutorialStep: Dispatch<SetStateAction<number>>;
};

const PetHatched = ({
  pet,
  alreadyOwned,
  display,
  setDisplay,
  interactiveTutorialStep,
  setInteractiveTutorialStep,
}: Props) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.only("xs"));
  const {
    userWallet,
    setUserWallet,
    userPets,
    setUserPets,
    userAlienPets,
    setUserAlienPets,
    userEarnings,
    setUserEarnings,
    setUserGems,
    userGemsEarnings,
    setUserGemsEarnings,
    isSpace,
    interactiveTutorialFinished,
    currentInteractiveTutorial,
  } = useApp();

  const { t } = useTranslation();

  const handleSellPet = () => {
    if (isSpace) {
      setUserGems((prevGems) => prevGems + pet.baseValue);
    } else {
      setUserWallet((prevWallet) => prevWallet + pet.baseValue);
    }
    setDisplay("none");
  };

  const handleKeepPet = () => {
    if (isSpace) {
      setUserAlienPets({
        ...userAlienPets,
        [pet.rarity]: [
          ...userAlienPets[pet.rarity as keyof typeof userPets],
          pet,
        ],
      });
      setUserGemsEarnings(userGemsEarnings + pet.earnings);
    } else {
      setUserPets({
        ...userPets,
        [pet.rarity]: [...userPets[pet.rarity as keyof typeof userPets], pet],
      });
      setUserEarnings(userEarnings + pet.earnings);
    }
    if (
      !interactiveTutorialFinished &&
      currentInteractiveTutorial == 1 &&
      interactiveTutorialStep == 3
    ) {
      setInteractiveTutorialStep((prev) => prev + 1);
    }
    setDisplay("none");
  };

  return (
    <Box
      sx={{
        width: "100%",
        height: { xs: "calc(100% - 76px)", md: "calc(100% - 100px)" },
        display: display,
        justifyContent: "center",
        alignItems: "center",
        position: "fixed",
        top: { xs: "76px", md: "100px" },
        left: 0,
        zIndex:
          !interactiveTutorialFinished &&
          currentInteractiveTutorial == 1 &&
          interactiveTutorialStep == 3
            ? 120000
            : 5000,
        backgroundColor: "background.paper",
      }}
    >
      <Grow in={display === "flex"} timeout={500}>
        <Box
          sx={{
            width: { xs: "92%", md: "50%" },
            height: { xs: "72%", md: "55%" },
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: "20px",
            zIndex:
              !interactiveTutorialFinished &&
              currentInteractiveTutorial == 1 &&
              interactiveTutorialStep == 3
                ? 120001
                : 1,
          }}
        >
          <Typography
            variant="h3"
            sx={{
              color: "text.primary",
              backgroundColor:
                !interactiveTutorialFinished &&
                currentInteractiveTutorial == 1 &&
                interactiveTutorialStep == 3
                  ? "background.paper"
                  : "transparent",
              p:
                !interactiveTutorialFinished &&
                currentInteractiveTutorial == 1 &&
                interactiveTutorialStep == 3
                  ? 1
                  : 0,
            }}
          >
            {alreadyOwned ? t("pets.alreadyOwned") : t("pets.newPet")}
          </Typography>
          <NewPet
            pet={pet}
            isZoo={false}
            sx={{
              width: "80%",
              height: "80%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "20px",
              mb: 6,
            }}
            listItemsSx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              mt: { xs: 0, md: 2 },
              mb: { xs: 0, md: "auto" },
              textTransform: "capitalize",
            }}
          />
          {alreadyOwned ? (
            <Typography variant="h4" sx={{ color: "red", fontWeight: "bold" }}>
              {t("pets.petSoldFor")} {formatNumber(pet.baseValue)}{" "}
              {isSpace ? t("home.userInfo.gems") : "$"}!
            </Typography>
          ) : (
            <Box
              sx={{
                width: "100%",
                display: "flex",
                justifyContent: "space-around",
                alignItems: "center",
              }}
            >
              <Button
                variant="contained"
                sx={{ backgroundColor: "red", p: 2 }}
                onClick={handleSellPet}
                disabled={
                  !interactiveTutorialFinished &&
                  currentInteractiveTutorial == 1 &&
                  interactiveTutorialStep == 3
                }
              >
                {t("pets.sell")}
                {isMobile
                  ? ""
                  : " " +
                    t("pets.for") +
                    " " +
                    pet.baseValue +
                    (isSpace ? " " + t("home.userInfo.gems") : " $")}
              </Button>
              <Button
                variant="contained"
                sx={{
                  p: 2,
                  zIndex:
                    !interactiveTutorialFinished &&
                    currentInteractiveTutorial == 1 &&
                    interactiveTutorialStep == 3
                      ? 120001
                      : 1,
                }}
                onClick={handleKeepPet}
              >
                {isMobile ? "" : t("pets.placeInZoo") + " "}Zoo
              </Button>
            </Box>
          )}
        </Box>
      </Grow>

      <Box
        sx={{
          width: "100%",
          height: "100%",
          position: "absolute",
          top: 0,
          left: 0,
          zIndex: 100000,
          backgroundColor: "black",
          opacity: 0.9,
          display:
            !interactiveTutorialFinished &&
            currentInteractiveTutorial == 1 &&
            interactiveTutorialStep == 3
              ? "block"
              : "none",
        }}
      ></Box>
    </Box>
  );
};

export default PetHatched;
