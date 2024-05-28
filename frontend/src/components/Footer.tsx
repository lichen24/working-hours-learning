import { Box, Flex } from "@chakra-ui/react"
import logo from "../assets/projectGateFullLogo.svg"
import footerthefirma from "../assets/footerthefirma.png"
import footerturkuamk from "../assets/footerturkuamk.png"

// TODO: Translate from JS to TS

export default function Footer() {
  if (window.location.pathname.startsWith("/login")) {
    return null
  } else {
    return (
      <Box bg="#0a0d26" color="#ffffff" py={12}>
        <Box maxW="1520px" mx="auto" px={4}>
          <Flex
            flexDirection={{ base: "column", md: "row" }}
            gap={8}
            alignItems="center"
          >
            <Box flex={{ base: "0 0 100%", md: "1" }} textAlign="center">
              <a href="/" style={{ color: "inherit", textDecoration: "none" }}>
                <Box>
                  <img src={logo} alt="" />
                </Box>
              </a>
              <Box mt={4}>
                <a
                  href="https://thefirma.fi/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img src={footerthefirma} alt="theFIRMAN logo" />
                </a>
              </Box>
            </Box>
            <Box flex="2" textAlign="center">
              <ul
                className="footermenu"
                style={{ listStyleType: "none", padding: 0 }}
              >
                <li>
                  <Flex alignItems="center" justifyContent="center">
                    <a style={{ color: "#ffffff" }}>
                      <span
                        style={{
                          verticalAlign: "middle",
                          fontWeight: "bold",
                        }}
                      >
                        theFIRMA Office
                      </span>
                      <br />
                      <span style={{ verticalAlign: "middle" }}>
                        Turku University of Applied Sciences
                        <br />
                        Joukahaisenkatu 3-5, 20520 Turku
                      </span>
                    </a>
                  </Flex>
                </li>
                <li>
                  <br />
                </li>
                <li>
                  <Flex alignItems="center" justifyContent="center">
                    {/* <FiMonitor style={{ marginRight: "4px" }} /> */}
                    <a
                      href="https://thefirma.fi/"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "#ffffff" }}
                    >
                      <span style={{ verticalAlign: "middle" }}>
                        theFIRMA.fi
                      </span>
                    </a>
                  </Flex>
                </li>
                <li>
                  <Flex alignItems="center" justifyContent="center">
                    <a
                      href="mailto:thefirma@edu.turkuamk.fi"
                      style={{ color: "#ffffff" }}
                    >
                      <span style={{ verticalAlign: "middle" }}>
                        thefirma(at)edu.turkuamk.fi
                      </span>
                    </a>
                  </Flex>
                </li>
                <li>
                  <Flex alignItems="center" justifyContent="center">
                    <a href="tel:+358 44 9072 080" style={{ color: "#ffffff" }}>
                      <span style={{ verticalAlign: "middle" }}>
                        +358 44 9072 080
                      </span>
                    </a>
                  </Flex>
                </li>
              </ul>
            </Box>
            <Box flex="1">
              <a
                href="https://www.tuas.fi/en/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={footerturkuamk}
                  alt="Turun ammattikorkeakoulun logo"
                />
              </a>
            </Box>
          </Flex>
          <Box
            borderTop="1px solid #8385a457"
            mt={8}
            py={4}
            textAlign="center"
            color="#8385a4"
            opacity={0.6}
            fontSize="14px"
            lineHeight="21px"
          >
            ©Project Gate {new Date().getFullYear()}. All Rights reserved.
          </Box>
        </Box>
      </Box>
    )
  }
}
