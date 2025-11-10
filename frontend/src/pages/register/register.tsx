import PGlogo from "../../assets/project-gate-small-logo.svg";
import { ErrorMessage } from "@/components/error-message";
import { toastBaseConfig } from "@/config/toast";
import { Route } from "@/routes/register";
import { userAPI } from "@/services/API/user";
import { UserCreatePayload } from "@/types/user/request";
import {
  Box,
  Button,
  Center,
  Flex,
  Heading,
  Image,
  Link,
  Text,
  useMediaQuery,
  useToast,
} from "@chakra-ui/react";
import { useRouter } from "@tanstack/react-router";
import { HttpStatusCode, isAxiosError } from "axios";
import { useState } from "react";
import { ZodIssue } from "zod";
import { Sideimage } from "../login/components/sideimage.tsx";
import { FormContent } from "./components/form-content";

export const Register = () => {
  const { competenceTracks, studyTracks, coursesResponse } =
    Route.useLoaderData();
  const courses = coursesResponse.data;
  const toast = useToast();
  const router = useRouter();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [studentId, setStudentId] = useState("");
  const [competenceTrackId, setCompetenceTrackId] = useState("");
  const [studyTrackId, setStudyTrackId] = useState("");
  const [enrollmentYear, setEnrollmentYear] = useState(0);
  const [errorMessage, setErrorMessage] = useState("");
  const [errorTitle, setErrorTitle] = useState("");
  const [openErrorModal, setOpenErrorModal] = useState(false);
  const [isBigScreen] = useMediaQuery("(min-width: 1480px)");
  const [courseId, setCourseId] = useState("");

  const isFormFilled =
    firstName &&
    lastName &&
    email &&
    password &&
    confirmPassword &&
    studyTrackId &&
    competenceTrackId &&
    enrollmentYear;

  const handleRegister = async () => {
    if (password !== confirmPassword) {
      setErrorTitle("Password Error");
      setErrorMessage("Passwords do not match.");
      setOpenErrorModal(true);
      return;
    }

    const userData: UserCreatePayload = {
      firstName,
      lastName,
      email,
      password,
      studentId,
      studyTrackId,
      competenceTrackId,
      enrollmentYear,
      courseId,
    };

    try {
      await userAPI.create(userData);
      toast({
        ...toastBaseConfig.success,
        title: "Account created",
        description:
          "Please check your email to confirm your account before logging in",
      });

      await router.navigate({ to: "/login" });
    } catch (error) {
      if (isAxiosError(error)) {
        const { response } = error;

        if (response) {
          const {
            data: { error },
          } = response;

          if (error?.name === "ZodError") {
            const { issues }: { issues: ZodIssue[] } = error;
            // Map issue path to get error types (email, password)
            const errorTypes = issues.map((issue) => issue.path[1]);
            const isEmailError = errorTypes.includes("email");
            const isPasswordError = errorTypes.includes("password");

            // TODO: Update error messages when Figma design is made
            if (isEmailError && isPasswordError) {
              setErrorTitle("E-mail and Password Error");
              setErrorMessage(
                "Please use your university e-mail address. Please ensure the password is at least 8 characters long and includes a mix of letters, numbers, and special characters."
              );
            } else if (isEmailError) {
              setErrorTitle("E-mail Error");
              setErrorMessage("Please use your university e-mail address.");
            } else if (isPasswordError) {
              setErrorTitle("Password Error");
              setErrorMessage(
                "The password does not meet security requirements. Please ensure it is at least 8 characters long and includes a mix of letters, numbers, and special characters."
              );
            }

            setOpenErrorModal(true);
          }
        }

        if (error.status === HttpStatusCode.Conflict) {
          setErrorTitle("E-mail Error");
          setErrorMessage(
            "Email not accepted. Try logging in or use a different one."
          );
          setOpenErrorModal(true);
        }
      }
    }
  };

  return (
    <Box bg="white" minH="100vh" position="relative">
      {!isBigScreen && (
        <Link href="login">
          <Image
            src={PGlogo}
            alt="Project Gate Logo"
            position="absolute"
            top="40px"
            left="60px"
            w="200px"
            h="auto"
          />
        </Link>
      )}
      <Flex
        w="100%"
        maxW="1920px"
        h={isBigScreen ? "1440px" : "auto"}
        minH={isBigScreen ? "auto" : "100vh"}
      >
        {isBigScreen && <Sideimage />}
        <Center
          w={isBigScreen ? "calc(100% - 960px)" : "100%"}
          minH={isBigScreen ? "1440px" : "100vh"}
          px={{ base: "16px", md: "32px" }}
          pt={isBigScreen ? "15px" : "80px"}
          py={isBigScreen ? "15px" : "80px"}
        >
          <Flex
            border="#E9ECEF solid 1px"
            p="8"
            textAlign="center"
            flexDir="column"
            m="auto"
            fontWeight="500"
            gap="1"
            bg="white"
            maxW="520px"
            w="100%"
            minHeight={isBigScreen ? "auto" : "643px"}
          >
            <Heading color="black" fontSize="3xl">
              Welcome to Project Gate!
            </Heading>
            <Text mt="-2" mb="1" color="firma.shade">
              Enter your details to register and continue with us.
            </Text>

            <FormContent
              firstName={firstName}
              lastName={lastName}
              email={email}
              password={password}
              confirmPassword={confirmPassword}
              studentId={studentId}
              studyTracks={studyTracks}
              competenceTracks={competenceTracks}
              enrollmentYear={enrollmentYear}
              setCompetenceTrackId={setCompetenceTrackId}
              setStudyTrackId={setStudyTrackId}
              setEnrollmentYear={setEnrollmentYear}
              setFirstName={setFirstName}
              setLastName={setLastName}
              setEmail={setEmail}
              setPassword={setPassword}
              setConfirmPassword={setConfirmPassword}
              setStudentId={setStudentId}
              courses={courses}
              setCourseId={setCourseId}
            />

            <Button
              width="100%"
              mt="10"
              p="6"
              h="56px"
              fontWeight="600"
              onClick={handleRegister}
              disabled={!isFormFilled}
            >
              Register
            </Button>

            <Text mt="0" color="firma.shade">
              Already have an account?{" "}
              <Link href="/login" color="firma.main" textDecor="underline">
                Login
              </Link>
            </Text>
          </Flex>
        </Center>
        {openErrorModal && (
          <ErrorMessage
            title={errorTitle}
            description={errorMessage}
            closeModal={() => {
              setOpenErrorModal(false);
            }}
          />
        )}
      </Flex>
    </Box>
  );
};
