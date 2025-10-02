import { Route, Routes } from "react-router";
import { NavigationMenu } from "./NavigationMenu";
import { MainPage } from "../pages/MainPage";
import { Card, CardBody, CardHeader } from "@heroui/react";

export const Layout = () => {
  return (
    <div className="flex flex-row gap-4 p-8 w-full">
      <NavigationMenu />
      <Card className="w-full">
        <CardHeader>Страница</CardHeader>
        <CardBody>
          <Routes>
            <Route path="/" element={<MainPage />} />
          </Routes>
        </CardBody>
      </Card>
    </div>
  );
};
