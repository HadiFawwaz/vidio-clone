import {
  Bell,
  BicepsFlexed,
  ChartSpline,
  CircleArrowRight,
  CirclePlay,
  Clapperboard,
  Croissant,
  EllipsisVertical,
  Laugh,
  LayoutDashboard,
  Medal,
  Menu,
  Panda,
  Search,
  Trophy,
  Tv,
  Volleyball,
} from "lucide-react-native";
import React from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default function index() {
  return (
    <SafeAreaView style={{ flex: 1, padding: 16 }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}>
          <Image
            source={require("./../../assets/images/Logo-SMKPesatITXPRO-2048x1365.webp")}
            style={{ width: 100, height: 77 }}
          />
          <View
            style={{
              flexDirection: "row",
              justifyContent: "flex-end",
              gap: 20,
              alignItems: "center",
              padding: 10,
            }}>
            <Search size={32} color="black" />
            <Bell size={32} color="black" />
            <TouchableOpacity>
              <Menu size={32} color="black" />
            </TouchableOpacity>
          </View>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View
            style={{
              flexDirection: "row",
              gap: 5,
            }}>
            <View
              style={{
                backgroundSize: "cover",
                backgroundColor: "lightgray",
                padding: 10,
                borderRadius: 12,
                borderWidth: 1,
                borderBlockColor: "gray",
                borderColor: "gray",
              }}>
              <Text>Sleep</Text>
            </View>
            <View
              style={{
                backgroundSize: "cover",
                backgroundColor: "lightgray",
                padding: 10,
                borderRadius: 12,
                borderWidth: 1,
                borderBlockColor: "gray",
                borderColor: "gray",
              }}>
              <Text>Feel Good</Text>
            </View>
            <View
              style={{
                backgroundSize: "cover",
                backgroundColor: "lightgray",
                padding: 10,
                borderRadius: 12,
                borderWidth: 1,
                borderBlockColor: "gray",
                borderColor: "gray",
              }}>
              <Text>Energize</Text>
            </View>
            <View
              style={{
                backgroundSize: "cover",
                backgroundColor: "lightgray",
                padding: 10,
                borderRadius: 12,
                borderWidth: 1,
                borderBlockColor: "gray",
                borderColor: "gray",
              }}>
              <Text>Relax</Text>
            </View>
            <View
              style={{
                backgroundSize: "cover",
                backgroundColor: "lightgray",
                padding: 10,
                borderRadius: 12,
                borderWidth: 1,
                borderBlockColor: "gray",
                borderColor: "gray",
              }}>
              <Text>Vibe</Text>
            </View>
            <View
              style={{
                backgroundSize: "cover",
                backgroundColor: "lightgray",
                padding: 10,
                borderRadius: 12,
                borderWidth: 1,
                borderBlockColor: "gray",
                borderColor: "gray",
              }}>
              <Text>Feel Good</Text>
            </View>
          </View>
        </ScrollView>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View
            style={{
              flexDirection: "row",
              gap: 10,
              paddingVertical: 10,
              marginTop: 20,
            }}>
            <Image
              source={require("./../../assets/images/download.jpeg")}
              style={{ borderRadius: 10, width: 300, height: 200 }}
            />
            <Image
              source={require("./../../assets/images/download (1).jpeg")}
              style={{ borderRadius: 10, width: 300, height: 200 }}
            />
            <Image
              source={require("./../../assets/images/download (2).jpeg")}
              style={{ borderRadius: 10, width: 300, height: 200 }}
            />
          </View>
        </ScrollView>
        <View
          style={{
            flexDirection: "row",
            gap: 5,
            marginTop: 30,
            justifyContent: "space-between",
          }}>
          <View>
            <View
              style={{
                backgroundSize: "cover",
                backgroundColor: "lightgray",
                padding: 15,
                borderRadius: 30,
                justifyContent: "center",
                alignItems: "center",
              }}>
              <Trophy size={25} color="black" />
            </View>
            <Text style={{ textAlign: "center" }}>Premier</Text>
          </View>
          <View>
            <View
              style={{
                backgroundSize: "cover",
                backgroundColor: "lightgray",
                padding: 15,
                borderRadius: 30,
                justifyContent: "center",
                alignItems: "center",
              }}>
              <Volleyball size={25} color="black" />
            </View>
            <Text style={{ textAlign: "center" }}>Sport</Text>
          </View>
          <View>
            <View
              style={{
                backgroundSize: "cover",
                backgroundColor: "lightgray",
                padding: 15,
                borderRadius: 30,
                justifyContent: "center",
                alignItems: "center",
              }}>
              <CirclePlay size={25} color="black" />
            </View>
            <Text style={{ textAlign: "center" }}>Music</Text>
          </View>
          <View>
            <View
              style={{
                backgroundSize: "cover",
                backgroundColor: "lightgray",
                padding: 15,
                borderRadius: 30,
                justifyContent: "center",
                alignItems: "center",
              }}>
              <Tv size={25} color="black" />
            </View>
            <Text style={{ textAlign: "center" }}>Movie</Text>
          </View>

          <View style={{ alignItems: "center" }}>
            <View
              style={{
                backgroundSize: "cover",
                backgroundColor: "lightgray",
                padding: 15,
                borderRadius: 30,
                justifyContent: "center",
                alignItems: "center",
              }}>
              <Clapperboard size={25} color="black" />
            </View>
            <Text style={{ textAlign: "center" }}>XXI</Text>
          </View>
        </View>
        <View
          style={{
            flexDirection: "row",
            gap: 5,
            marginTop: 30,
            justifyContent: "space-between",
          }}>
          <View>
            <View
              style={{
                backgroundSize: "cover",
                backgroundColor: "lightgray",
                padding: 15,
                borderRadius: 30,
                justifyContent: "center",
                alignItems: "center",
              }}>
              <Panda size={25} color="black" />
            </View>
            <Text style={{ textAlign: "center" }}>Kids</Text>
          </View>
          <View>
            <View
              style={{
                backgroundSize: "cover",
                backgroundColor: "lightgray",
                padding: 15,
                borderRadius: 30,
                justifyContent: "center",
                alignItems: "center",
              }}>
              <Medal size={25} color="black" />
            </View>
            <Text style={{ textAlign: "center" }}>EPL</Text>
          </View>
          <View>
            <View
              style={{
                backgroundSize: "cover",
                backgroundColor: "lightgray",
                padding: 15,
                borderRadius: 30,
                justifyContent: "center",
                alignItems: "center",
              }}>
              <BicepsFlexed size={25} color="black" />
            </View>
            <Text style={{ textAlign: "center" }}>Gym</Text>
          </View>

          <View>
            <View
              style={{
                backgroundSize: "cover",
                backgroundColor: "lightgray",
                padding: 15,
                borderRadius: 30,
                justifyContent: "center",
                alignItems: "center",
              }}>
              <Croissant size={25} color="black" />
            </View>
            <Text style={{ textAlign: "center" }}>Food</Text>
          </View>
          <View>
            <View
              style={{
                backgroundSize: "cover",
                backgroundColor: "lightgray",
                padding: 15,
                borderRadius: 30,
                justifyContent: "center",
                alignItems: "center",
              }}>
              <LayoutDashboard size={25} color="black" />
            </View>
            <Text style={{ textAlign: "center" }}>Other</Text>
          </View>
        </View>
        <View
          style={{
            justifyContent: "space-between",
            flexDirection: "row",
            alignItems: "center",
            marginTop: 30,
          }}>
          <Text style={{ fontSize: 18, fontWeight: "bold" }}>
            Pertandingan Hari Ini
          </Text>
          <CircleArrowRight size={25} color="gray" />
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View
            style={{
              flexDirection: "row",
              gap: 10,
              paddingVertical: 10,
            }}>
            <View>
              <Image
                source={require("./../../assets/images/download (3).jpeg")}
                style={{ borderRadius: 10, width: 160, height: 100 }}
              />
              <Text
                style={{
                  textAlign: "left",
                  marginTop: 5,
                  fontSize: 16,
                  fontWeight: "bold",
                }}>
                Getave VS Valencia - LaLiga
              </Text>
              <Text style={{ textAlign: "left", color: "gray" }}>Bein 1</Text>
            </View>
            <View>
              <Image
                source={require("./../../assets/images/download (4).jpeg")}
                style={{ borderRadius: 10, width: 160, height: 100 }}
              />
              <Text
                style={{
                  textAlign: "left",
                  marginTop: 5,
                  fontSize: 16,
                  fontWeight: "bold",
                }}>
                MU VS Man City - EPL
              </Text>
              <Text style={{ textAlign: "left", color: "gray" }}>
                Sportstation
              </Text>
            </View>
            <View>
              <Image
                source={require("./../../assets/images/download (5).jpeg")}
                style={{ borderRadius: 10, width: 160, height: 100 }}
              />
              <Text
                style={{
                  textAlign: "left",
                  marginTop: 5,
                  fontSize: 16,
                  fontWeight: "bold",
                }}>
                MU VS Arsenal - EPL
              </Text>
              <Text style={{ textAlign: "left", color: "gray" }}>
                SportStation
              </Text>
            </View>
          </View>
        </ScrollView>
        <View
          style={{
            justifyContent: "space-between",
            flexDirection: "row",
            alignItems: "center",
            marginTop: 30,
          }}>
          <Text style={{ fontSize: 18, fontWeight: "bold" }}>
            Favorit Selamanya
          </Text>
          <CircleArrowRight size={25} color="gray" />
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View
            style={{
              flexDirection: "row",
              gap: 20,
              paddingVertical: 10,
            }}>
            <View>
              <Image
                source={require("./../../assets/images/download (6).jpeg")}
                style={{
                  borderRadius: 10,
                  width: 120,
                  height: 100,
                  justifyContent: "center",
                  alignContent: "center",
                }}
              />
              <Text
                style={{
                  textAlign: "left",
                  marginTop: 5,
                  fontSize: 16,
                  fontWeight: "bold",
                }}>
                Classic Dangdut
              </Text>
              <Text style={{ textAlign: "left", color: "gray" }}>
                Elvy Sukaesih, Rita
              </Text>
            </View>
            <View>
              <Image
                source={require("./../../assets/images/download (7).jpeg")}
                style={{ borderRadius: 10, width: 150, height: 100 }}
              />
              <Text
                style={{
                  textAlign: "left",
                  marginTop: 5,
                  fontSize: 16,
                  fontWeight: "bold",
                }}>
                Pop Indonesia ‘90-an
              </Text>
              <Text style={{ textAlign: "left", color: "gray" }}>
                Ebiet G Ade, Franky
              </Text>
            </View>
            <View>
              <Image
                source={require("./../../assets/images/download (8).jpeg")}
                style={{ borderRadius: 10, width: 150, height: 100 }}
              />
              <Text
                style={{
                  textAlign: "left",
                  marginTop: 5,
                  fontSize: 16,
                  fontWeight: "bold",
                }}>
                Reggae
              </Text>
              <Text style={{ textAlign: "left", color: "gray" }}>
                Momonon, Dhyo Haw
              </Text>
            </View>
          </View>
        </ScrollView>
        <View
          style={{
            justifyContent: "space-between",
            flexDirection: "row",
            alignItems: "center",
            marginTop: 30,
          }}>
          <Text style={{ fontSize: 18, fontWeight: "bold" }}>
            Upcoming On ....
          </Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View
            style={{
              flexDirection: "row",
              gap: 10,
              paddingVertical: 10,
            }}>
            <View>
              <Image
                source={require("./../../assets/images/download (9).jpeg")}
                style={{ borderRadius: 10, width: 160, height: 100 }}
              />
            </View>
            <View>
              <Image
                source={require("./../../assets/images/download (10).jpeg")}
                style={{ borderRadius: 10, width: 160, height: 100 }}
              />
            </View>
            <View>
              <Image
                source={require("./../../assets/images/download (11).jpeg")}
                style={{ borderRadius: 10, width: 160, height: 100 }}
              />
            </View>
          </View>
        </ScrollView>
        <View
          style={{
            justifyContent: "space-between",
            flexDirection: "row",
            alignItems: "center",
            marginTop: 30,
          }}>
          <Text style={{ fontSize: 18, fontWeight: "bold" }}>
            Most Commented Vidio
          </Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={{ flexDirection: "row", paddingHorizontal: 10 }}>
            <View
              style={{
                backgroundColor: "lightgray",
                borderRadius: 16,
                padding: 12,
                marginRight: 12,
                marginTop: 10,
              }}>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}>
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <Image
                    source={require("./../../assets/images/download (2).jpeg")}
                    style={{
                      width: 100,
                      height: 40,
                      borderRadius: 8,
                      marginRight: 10,
                    }}
                  />
                  <View>
                    <Text style={{ fontWeight: "bold", fontSize: 14 }}>
                      Transformer Revenge Of The Fallen
                    </Text>
                    <Text style={{ fontSize: 12, color: "gray" }}>
                      Micheal Bay
                    </Text>
                  </View>
                </View>

                <EllipsisVertical size={20} color="black" />
              </View>

              <View
                style={{
                  backgroundColor: "#fff",
                  borderRadius: 12,
                  padding: 10,
                  marginTop: 12,
                }}>
                <Text style={{ fontSize: 12, color: "gray", marginBottom: 6 }}>
                  Comments 9.6k
                </Text>

                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <View
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 14,
                      backgroundColor: "#d1d1d1",
                      alignItems: "center",
                      justifyContent: "center",
                      marginRight: 8,
                    }}>
                    <Text style={{ fontWeight: "bold", fontSize: 12 }}>HD</Text>
                  </View>

                  <Text style={{ fontSize: 12, flex: 1 }}>
                    Film Dari Micheal Bay ini keren banget
                  </Text>
                </View>
              </View>
            </View>
          </View>
          <View style={{ flexDirection: "row", paddingHorizontal: 10 }}>
            <View
              style={{
                backgroundColor: "lightgray",
                borderRadius: 16,
                padding: 12,
                marginRight: 12,
                marginTop: 10,
              }}>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}>
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <Image
                    source={require("./../../assets/images/download.jpeg")}
                    style={{
                      width: 100,
                      height: 40,
                      borderRadius: 8,
                      marginRight: 10,
                    }}
                  />
                  <View>
                    <Text style={{ fontWeight: "bold", fontSize: 14 }}>
                      Star Wars ROTS
                    </Text>
                    <Text style={{ fontSize: 12, color: "gray" }}>
                      George Lucas
                    </Text>
                  </View>
                </View>

                <EllipsisVertical size={20} color="black" />
              </View>

              <View
                style={{
                  backgroundColor: "#fff",
                  borderRadius: 12,
                  padding: 10,
                  marginTop: 12,
                }}>
                <Text style={{ fontSize: 12, color: "gray", marginBottom: 6 }}>
                  Comments 9.6k
                </Text>

                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <View
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 14,
                      backgroundColor: "#d1d1d1",
                      alignItems: "center",
                      justifyContent: "center",
                      marginRight: 8,
                    }}>
                    <Text style={{ fontWeight: "bold", fontSize: 12 }}>AK</Text>
                  </View>

                  <Text style={{ fontSize: 12, flex: 1 }}>
                    Film Dari George Lucas ini Menginspirasi Banget
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
        <View
          style={{
            justifyContent: "space-between",
            flexDirection: "row",
            alignItems: "center",
            marginTop: 30,
          }}>
          <Text style={{ fontSize: 18, fontWeight: "bold" }}>Explore</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={{ flexDirection: "row", marginTop: 20 }}>
            <View
              style={{
                width: 150,
                height: 120,
                backgroundColor: "#e6e6e6",
                borderRadius: 16,
                padding: 12,
                marginRight: 12,
              }}>
              <Clapperboard
                size={32}
                color="#6b6b6b"
                strokeWidth={1.8}
                style={{
                  marginBottom: 8,
                }}
              />

              <Text
                style={{
                  fontSize: 12,
                  color: "#6b6b6b",
                  textAlign: "left",
                  marginTop: 20,
                }}>
                New{"\n"}releases
              </Text>
            </View>
            <View
              style={{
                width: 150,
                height: 120,
                backgroundColor: "#e6e6e6",
                borderRadius: 16,
                padding: 12,
                marginRight: 12,
              }}>
              <ChartSpline
                size={32}
                color="#6b6b6b"
                strokeWidth={1.8}
                style={{
                  marginBottom: 8,
                }}
              />

              <Text
                style={{
                  fontSize: 12,
                  color: "#6b6b6b",
                  textAlign: "left",
                  marginTop: 20,
                }}>
                Chart
              </Text>
            </View>
            <View
              style={{
                width: 150,
                height: 120,
                backgroundColor: "#e6e6e6",
                borderRadius: 16,
                padding: 12,
                marginRight: 12,
              }}>
              <Laugh
                size={32}
                color="#6b6b6b"
                strokeWidth={1.8}
                style={{
                  marginBottom: 8,
                }}
              />

              <Text
                style={{
                  fontSize: 12,
                  color: "#6b6b6b",
                  textAlign: "left",
                  marginTop: 20,
                }}>
                Moods &{"\n"}Genres
              </Text>
            </View>
          </View>
        </ScrollView>
      </ScrollView>
    </SafeAreaView>
  );
}
