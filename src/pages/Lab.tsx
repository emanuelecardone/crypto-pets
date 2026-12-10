import {
  Box,
  Button,
  Grow,
  List,
  ListItem,
  MenuItem,
  Select,
  Typography,
} from "@mui/material";
import { Link } from "react-router-dom";
import "./lab.css";
import { useApp } from "../context/AppContext";
import { useState, useRef, useEffect } from "react";
import Header from "../components/Header";
import { useTranslation } from "react-i18next";
import { formatNumber } from "../utilities/formatNumber";

const Lab = () => {
  const {
    userWallet,
    setUserWallet,
    userPets,
    setUserPets,
    userAlienPets,
    setUserAlienPets,
    mutations,
    mutationOdds,
    interactiveTutorialFinished,
    setCurrentInteractiveTutorial,
    currentInteractiveTutorial,
  } = useApp();

  const { t } = useTranslation();

  const [interactiveTutorialStep, setInteractiveTutorialStep] = useState(2);

  const [selectedPetName, setSelectedPetName] = useState<string>(
    Object.values(userPets).flatMap((rarityGroup) => rarityGroup).length > 0
      ? Object.values(userPets).flatMap((rarityGroup) => rarityGroup)[0].name
      : Object.values(userAlienPets).flatMap((rarityGroup) => rarityGroup)
            .length > 0
        ? Object.values(userAlienPets).flatMap((rarityGroup) => rarityGroup)[0]
            .name
        : "",
  );

  const [resultText, setResultText] = useState<string>(t("lab.tryMutate"));
  const [animateText, setAnimateText] = useState<boolean>(true);
  const [disabled, setDisabled] = useState<boolean>(false);
  const MUTATION_PRICE = 20000;

  const textTimerRef = useRef<NodeJS.Timeout | null>(null);
  const textScaleTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (textTimerRef.current) clearTimeout(textTimerRef.current);
      if (textScaleTimerRef.current) clearTimeout(textScaleTimerRef.current);
    };
  }, []);

  const handleRollMutation = () => {
    if (userWallet < MUTATION_PRICE) {
      console.log("Cash insufficiente per tentare la mutazione!");
      return;
    }
    setDisabled(true);
    setTimeout(() => {
      setDisabled(false);
    }, 520);
    if (textTimerRef.current) {
      clearTimeout(textTimerRef.current);
    }
    if (textScaleTimerRef.current) {
      clearTimeout(textScaleTimerRef.current);
    }

    const random = Math.random() * 100;

    setUserWallet((prev) => prev - MUTATION_PRICE);

    if (random < 50) {
      setAnimateText(false);
      setTimeout(() => {
        setAnimateText(true);
        setResultText(t("lab.failAttempt"));
      }, 300);

      textTimerRef.current = setTimeout(() => {
        setResultText("Try to mutate a pet!");
        textTimerRef.current = null;
        textScaleTimerRef.current = null;
      }, 5000);

      return;
    }

    let selectedMutation: any = null;

    if (random >= 50 && random < 70) {
      // 20% chance
      selectedMutation = mutations[0];
    } else if (random >= 70 && random < 85) {
      // 15% chance
      selectedMutation = mutations[1];
    } else if (random >= 85 && random < 95) {
      // 10% chance
      selectedMutation = mutations[2];
    } else if (random >= 95 && random < 99.5) {
      // 4.5% chance
      selectedMutation = mutations[3];
    } else if (random >= 99.5) {
      // 0.5% chance super rara!
      selectedMutation = mutations[4];
    }

    setAnimateText(false);
    setTimeout(() => {
      setAnimateText(true);
      setResultText(
        t("lab.successAttempt") +
          " " +
          t("lab." + selectedMutation.name.toLowerCase()),
      );
    }, 300);

    textTimerRef.current = setTimeout(() => {
      setAnimateText(false);
      setTimeout(() => {
        setAnimateText(true);
        setResultText("Try to mutate a pet!");
        textTimerRef.current = null;
      }, 300);
    }, 5000);

    const targetPet = [
      ...Object.values(userPets),
      ...Object.values(userAlienPets),
    ]
      .flatMap((rarityGroup) => rarityGroup)
      .find((pet: any) => pet.name === selectedPetName);

    if (targetPet) {
      console.log(targetPet);
      const currentSelectedPetRarity =
        targetPet.rarity as keyof typeof userPets;

      const currentUserPets = { ...userPets };
      const currentUserAlienPets = { ...userAlienPets };

      if (currentUserPets[currentSelectedPetRarity]) {
        currentUserPets[currentSelectedPetRarity] = currentUserPets[
          currentSelectedPetRarity
        ].map((pet: any) => {
          if (pet.name === selectedPetName) {
            return {
              ...pet,
              mutation: {
                type: selectedMutation.type,
                name: selectedMutation.name,
                bonusMultiplier: selectedMutation.bonusMultiplier,
              },
            };
          }
          return pet;
        });

        setUserPets(currentUserPets);

        console.log(
          `Pet ${selectedPetName} potenziato con successo con il tratto ${selectedMutation.name}!`,
        );
      }
      if (currentUserAlienPets[currentSelectedPetRarity]) {
        currentUserAlienPets[currentSelectedPetRarity] = currentUserAlienPets[
          currentSelectedPetRarity
        ].map((pet: any) => {
          if (pet.name === selectedPetName) {
            return {
              ...pet,
              mutation: {
                type: selectedMutation.type,
                name: selectedMutation.name,
                bonusMultiplier: selectedMutation.bonusMultiplier,
              },
            };
          }
          return pet;
        });

        setUserAlienPets(currentUserAlienPets);

        console.log(
          `Pet ${selectedPetName} potenziato con successo con il tratto ${selectedMutation.name}!`,
        );
      }
    }
  };

  useEffect(() => {
    if (
      !interactiveTutorialFinished &&
      currentInteractiveTutorial == 4 &&
      interactiveTutorialStep == 2
    ) {
      setTimeout(() => {
        setInteractiveTutorialStep(3);
      }, 5000);
    }
  }, [
    interactiveTutorialStep,
    currentInteractiveTutorial,
    interactiveTutorialFinished,
    setInteractiveTutorialStep,
  ]);

  return (
    <Box
      className="lab"
      sx={{
        backgroundColor: "background.paper",
        color: "primary.main",
        pb: { xs: "20px", md: "150px" },
      }}
    >
      <Header interactiveTutorialStep={interactiveTutorialStep} />

      <Typography variant="h2" sx={{ color: "secondary.main" }}>
        {t("lab.lab")}
      </Typography>

      <Box className="lab-container">
        <Box
          sx={{
            width: "100%",
            height: "50%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            p: { xs: 1, md: 3 },
          }}
        >
          <Box
            sx={{
              width: { xs: "100%", md: "50%" },
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              gap: { xs: "5px", md: "10px" },
              borderRadius: "5px",
              backgroundColor: "background.secondary",
              zIndex:
                !interactiveTutorialFinished &&
                currentInteractiveTutorial == 4 &&
                interactiveTutorialStep == 2
                  ? 120000
                  : 1,
            }}
          >
            <Grow in={animateText} timeout={500}>
              <Typography
                variant="h3"
                sx={{
                  mb: 0.5,
                  fontWeight: "bold",
                  color: "secondary.main",
                }}
              >
                {resultText}
              </Typography>
            </Grow>
            {Object.values(userPets).flatMap((rarityGroup) => rarityGroup)
              .length > 0 ||
            Object.values(userAlienPets).flatMap((rarityGroup) => rarityGroup)
              .length > 0 ? (
              <Select
                value={selectedPetName}
                onChange={(e) => setSelectedPetName(e.target.value)}
                sx={{
                  ".MuiOutlinedInput-notchedOutline": {
                    borderColor: "blue",
                  },
                }}
              >
                {[...Object.values(userPets), ...Object.values(userAlienPets)]
                  .flatMap((rarityGroup) => rarityGroup)
                  .map((pet: any, index: number) => (
                    <MenuItem key={"select-pet-" + index} value={pet.name}>
                      {pet.name}{" "}
                      {pet.mutation
                        ? `[${t("lab." + pet.mutation.name.toLowerCase())}]`
                        : ""}
                    </MenuItem>
                  ))}
              </Select>
            ) : (
              <Typography variant="h5" sx={{ color: "text.primary" }}>
                {t("lab.noPets")}
              </Typography>
            )}

            <Button
              variant="contained"
              color="primary"
              disabled={
                userWallet < MUTATION_PRICE ||
                disabled ||
                (Object.values(userPets).flatMap((petCategory) => petCategory)
                  .length == 0 &&
                  Object.values(userAlienPets).flatMap(
                    (petCategory) => petCategory,
                  ).length == 0)
              }
              onClick={handleRollMutation}
              sx={{ textWrap: "nowrap" }}
            >
              {t("lab.tryMutation")} (💰 {formatNumber(MUTATION_PRICE)})
            </Button>
          </Box>
        </Box>
        <Box
          sx={{
            width: "100%",
            height: "50%",
            textTransform: "capitalize",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            p: { xs: 1, md: 3 },
          }}
        >
          <Box
            sx={{
              width: { xs: "100%", md: "50%" },
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              gap: { xs: "5px", md: "10px" },
              borderRadius: "5px",
              backgroundColor: "background.secondary",
              zIndex:
                !interactiveTutorialFinished &&
                currentInteractiveTutorial == 4 &&
                interactiveTutorialStep == 2
                  ? 120000
                  : 1,
            }}
          >
            <Typography
              variant="h3"
              sx={{
                fontWeight: "bold",
                color: "secondary.main",
                display: { xs: "none", md: "block" },
              }}
            >
              {t("lab.odds")}
            </Typography>
            <List
              sx={{
                p: 0,
                m: 0,
                height: "70%",
                overflowY: "auto",
              }}
            >
              {Object.entries(mutationOdds).map((values, index) => (
                <ListItem key={"odd-" + index} sx={{ p: { xs: 0, md: 0.5 } }}>
                  <Typography variant="h4">
                    {t("lab." + values[0])}: {values[1]}%
                  </Typography>
                </ListItem>
              ))}
            </List>
          </Box>
        </Box>
      </Box>

      {/* INTERACTIVE TUTORIAL */}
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
            !interactiveTutorialFinished && currentInteractiveTutorial == 4
              ? "block"
              : "none",
        }}
      ></Box>

      <Box
        sx={{
          position: "absolute",
          bottom: { xs: "10px", md: "50%" },
          left: { xs: "15px", md: "calc(75% - 40px)" },
          transform: { xs: "auto", md: "translateY(50%)" },
          width: { xs: "calc(100% - 30px)", md: "25%" },
          zIndex: 120000,
          backgroundColor: "background.paper",
          color: "text.primary",
          border: "1px solid",
          borderColor: "divider",
          boxShadow: "0 12px 32px rgba(0, 0, 0, 0.38)",
          display:
            !interactiveTutorialFinished && currentInteractiveTutorial == 4
              ? "block"
              : "none",
          p: { xs: 2, md: 4 },
          borderRadius: "5px",
        }}
      >
        <Typography variant="h4">
          {t(
            "interactiveTutorial." +
              (currentInteractiveTutorial + 1) +
              ".step" +
              interactiveTutorialStep,
          )}
        </Typography>
      </Box>
    </Box>
  );
};

export default Lab;
