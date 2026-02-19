import React from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { FaBox, FaTruck, FaRegClock } from "react-icons/fa";
import { ChevronDown } from "lucide-react";

export default function TrackOrder() {
  const [activeTab, setActiveTab] = React.useState("order");

  const tabs = [
    { value: "order", label: "My Order" },
    { value: "address", label: "My Addresses" },
    { value: "payment", label: "My Payment Methods" },
    { value: "preferences", label: "My Preferences" },
    { value: "support", label: "Support" },
  ];

  const updates = [
    {
      time: "17:33 - 20/06/25",
      location: "Chicago USA",
      event: "Carrier: Fireplace\nItem Tracking No: F847368394756",
    },
    {
      time: "17:33 - 20/06/25",
      location: "Chicago USA",
      event: "Carrier: Fireplace\nItem Tracking No: F847368394756",
    },
    {
      time: "17:33 - 20/06/25",
      location: "Chicago USA",
      event: "Carrier: Fireplace\nItem Tracking No: F847368394756",
    },
  ];

  return (
    <div className="min-h-screen text-gray-700 flex flex-col">
      <h2 className="text-3xl text-black font-bold mb-6">Welcome, Michele.</h2>

      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="w-full md:mt-20 md:flex-row flex flex-col md:items-start"
      >
        {/* mobile Dropdown */}
        <div className="block md:hidden">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="w-7/12 ml-auto flex justify-between items-center"
              >
                {tabs.find((t) => t.value === activeTab)?.label}
                <ChevronDown className="w-4 h-4 ml-2" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="min-w-full!">
              {tabs.map((tab) => (
                <DropdownMenuItem
                  key={tab.value}
                  onClick={() => setActiveTab(tab.value)}
                >
                  {tab.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* sidebar Tabs for Desktop */}
        <div className="hidden md:block w-64">
          <TabsList className="flex flex-col items-start gap-4 bg-transparent p-0">
            {tabs.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="text-sm font-medium text-gray-800 hover:text-primary data-[state=active]:text-primary"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        {/* Tab Content Area */}
        <div className="w-full md:pl-30 md:-mt-45   ">
          {/* order */}
          <TabsContent value="order">
            <header className="flex items-center mt-10 flex-col mb-8 md:mb-10">
              <h1 className="md:text-5xl text-3xl md:pb-3 border-b-4 w-fit border-primary font-bold">
                Track order
              </h1>
            </header>

            <p className="text-sm text-gray-500 text-center mb-10">
              My Orders / Order Details / Tracking
            </p>

            <p className="text-2xl font-bold text-center mb-5">Tracking</p>

            {/* Tracking Steps */}
            <div className="flex justify-center items-center gap-6 mb-12">
              <div className="flex flex-col items-center">
                <div className="bg-primary text-white p-3 rounded-full">
                  <FaBox />
                </div>
                <p className="text-sm font-semibold mt-2">Ordered</p>
                <p className="text-xs text-gray-500">19/06/25 17:28</p>
              </div>

              <div className="w-16 h-0.5 bg-gray-300"></div>

              <div className="flex flex-col items-center">
                <div className="bg-primary text-white p-3 rounded-full">
                  <FaTruck />
                </div>
                <p className="text-sm font-semibold mt-2">Shipped</p>
                <p className="text-xs text-gray-500">19/06/25 17:28</p>
              </div>

              <div className="w-16 h-0.5 bg-gray-300"></div>

              <div className="flex flex-col items-center">
                <div className="bg-primary text-white p-3 rounded-full">
                  <FaRegClock />
                </div>
                <p className="text-sm font-semibold mt-2">Estimated</p>
                <p className="text-xs text-gray-500">16/06/25 17:28</p>
              </div>
            </div>

            {/* Updates */}
            <Card className="border-none shadow-none">
              <CardHeader className="font-semibold text-base">
                Updates
              </CardHeader>
              <CardContent className="p-0">
                <div className="grid grid-cols-3 text-sm font-medium px-6 py-3 text-gray-600">
                  <p>Time/Date</p>
                  <p>Location</p>
                  <p>Event</p>
                </div>
                <Separator />
                {updates.map((u, i) => (
                  <div
                    key={i}
                    className="grid grid-cols-3 px-6 py-4 text-sm text-gray-700 border-b border-gray-100"
                  >
                    <p>{u.time}</p>
                    <p>{u.location}</p>
                    <pre className="whitespace-pre-line font-sans">
                      {u.event}
                    </pre>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* address tab */}
          <TabsContent value="address">
            <div className="mt-8 ">
              <h3 className="text-lg font-semibold mb-4">Saved Addresses</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="border rounded-lg p-4 shadow-sm bg-white">
                  <h4 className="font-medium text-gray-800">Home</h4>
                  <p className="text-sm text-gray-600 mt-1">
                    123 Main Street, Los Angeles, California, USA
                  </p>
                </div>

                <div className="border rounded-lg p-4 shadow-sm bg-white">
                  <h4 className="font-medium text-gray-800">Office</h4>
                  <p className="text-sm text-gray-600 mt-1">
                    45 King’s Road, London, United Kingdom
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Payment tab */}
          <TabsContent value="payment">
            <div className="mt-8 ">
              <h3 className="text-lg font-semibold mb-4">Payment Methods</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg bg-white shadow-sm">
                  <div>
                    <p className="font-medium">Visa Ending • 1245</p>
                    <p className="text-sm text-gray-500">Expires 09/28</p>
                  </div>
                  <button className="text-sm text-primary hover:underline">
                    Edit
                  </button>
                </div>
                <div className="flex items-center justify-between p-4 border rounded-lg bg-white shadow-sm">
                  <div>
                    <p className="font-medium">Mastercard Ending • 8821</p>
                    <p className="text-sm text-gray-500">Expires 12/30</p>
                  </div>
                  <button className="text-sm text-primary hover:underline">
                    Edit
                  </button>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Preferences tab */}
          <TabsContent value="preferences">
            <div className="mt-8 ">
              <h3 className="text-lg font-semibold mb-4">User Preferences</h3>
              <div className="space-y-6">
                <div>
                  <p className="font-medium mb-1">Language</p>
                  <select className="w-full sm:w-60 border bg-secondary rounded-lg p-2">
                    <option>English</option>
                    <option>Spanish</option>
                  </select>
                </div>

                <div>
                  <p className="font-medium mb-1">Notifications</p>
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      className="w-4 h-4 accent-primary"
                      defaultChecked
                    />
                    <span>Email Notifications</span>
                  </div>
                  <div className="flex items-center gap-3 mt-2">
                    <input type="checkbox" className="w-4 h-4 accent-primary" />
                    <span>SMS Alerts</span>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          {/*  support tab */}
          <TabsContent value="support">
            <div className="mt-8 ">
              <h3 className="text-lg font-semibold mb-4">Support</h3>
              <div className="space-y-4">
                <div className="border rounded-lg p-4 bg-white shadow-sm">
                  <p className="font-medium text-gray-800">Live Chat</p>
                  <p className="text-sm text-gray-600 mt-1">
                    Chat with our support team
                  </p>
                </div>

                <div className="border rounded-lg p-4 bg-white shadow-sm">
                  <p className="font-medium text-gray-800">Email Support</p>
                  <p className="text-sm text-gray-600 mt-1">
                    support@unitedfireplaces.com
                  </p>
                </div>

                <div className="border rounded-lg p-4 bg-white shadow-sm">
                  <p className="font-medium text-gray-800">FAQ</p>
                  <p className="text-sm text-gray-600 mt-1">
                    Find answers to common questions
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
