"use client"

import { useState } from "react"
import Sidebar from "@/components/sidebar"
import MainContent from "@/components/main-content"
import HomePage from "@/components/home-page"
import ProgramsPage from "@/components/programs-page"
import MembershipsPage from "@/components/memberships-page"
import DocumentsPage from "@/components/documents-page"
import PaymentsPage from "@/components/payments-page"
import PeoplePage from "@/components/people-page"
import CommunicationPage from "@/components/communication-page"
import NotificationsPage from "@/components/notifications-page"
import SearchPage from "@/components/search-page"

export default function Home() {
  const [activeSection, setActiveSection] = useState("Events")

  const renderContent = () => {
    switch (activeSection) {
      case "Home":
        return <HomePage />
      case "Programs":
        return <ProgramsPage />
      case "Events":
        return <MainContent />
      case "Memberships":
        return <MembershipsPage />
      case "Documents":
        return <DocumentsPage />
      case "Payments":
        return <PaymentsPage />
      case "People":
        return <PeoplePage />
      case "Communication":
        return <CommunicationPage />
      case "Notifications":
        return <NotificationsPage />
      case "Search":
        return <SearchPage />
      default:
        return <MainContent />
    }
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />
      {renderContent()}
    </div>
  )
}
