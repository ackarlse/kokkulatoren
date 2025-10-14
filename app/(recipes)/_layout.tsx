import { Slot, Tabs } from "expo-router";

export default function RecepieGroupLayout(){
    return <Tabs>
        <Tabs.Screen
        name="back"
        options={{
          title: "Back",
        }}
      />
    </Tabs>

}