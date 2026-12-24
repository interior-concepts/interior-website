"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import {
  Plus,
  Trash2,
  Edit3,
  RotateCcw,
  Eye,
  CheckCircle2,
  Search,
  X,
  Sparkles,
  Upload,
  Copy,
  ExternalLink,
  FileText,
  ImageIcon,
  Database,
  Check,
  Loader2,
  CloudUpload,
  MapPin,
  RefreshCw,
  Info,
  Star,
  Images,
  FolderPlus,
  SlidersHorizontal,
  ArrowRight,
  Building2,
  Home,
  Wrench,
  Sofa,
  CheckCheck,
  ShieldCheck,
  Lock,
  LogOut,
  LayoutDashboard,
  GripVertical,
  EyeOff,
  Briefcase,
  User,
  Maximize2,
  Calendar,
  Users,
  PencilRuler,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Project,
  fetchProjectsFromDatabase,
  saveProjectToDatabase,
  deleteProjectFromDatabase,
  getStoredProjects,
  saveStoredProjects,
  resetProjectsToDefault,
} from "@/lib/projects-data"

// ─── Hardcoded admin credentials ────────────────────────────────────────────
const ADMIN_USERNAME = "interiorconceptsstudio"
const ADMIN_PASSWORD = "ics1234"
const AUTH_KEY = "ics_admin_authed"

// ─── Hero image type ─────────────────────────────────────────────────────────
interface HeroImageRecord {
  id: string
  url: string
  title: string | null
  sortOrder: number
  active: boolean
  createdAt: string
}

// ─── Service Card type ───────────────────────────────────────────────────────
interface ServiceCardRecord {
  id: string
  title: string
  subtitle: string | null
  description: string
  href: string
  imageUrl: string | null
  sortOrder: number
  active: boolean
  createdAt?: string
  updatedAt?: string
}

interface BlobFile {
  url: string
  pathname: string
  size: number
  uploadedAt: string
}

export default function AdminSettingsPage() {
  // ── Auth state ────────────────────────────────────────────────────────────
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loginUsername, setLoginUsername] = useState("")
  const [loginPassword, setLoginPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loginError, setLoginError] = useState("")
  const [isLoggingIn, setIsLoggingIn] = useState(false)

  // On mount, check sessionStorage for existing auth
  useEffect(() => {
    if (typeof window !== "undefined" && sessionStorage.getItem(AUTH_KEY) === "true") {
      setIsAuthenticated(true)
    }
  }, [])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoggingIn(true)
    setLoginError("")
    setTimeout(() => {
      if (loginUsername === ADMIN_USERNAME && loginPassword === ADMIN_PASSWORD) {
        sessionStorage.setItem(AUTH_KEY, "true")
        setIsAuthenticated(true)
      } else {
        setLoginError("Incorrect username or password. Please try again.")
      }
      setIsLoggingIn(false)
    }, 600)
  }

  const handleLogout = () => {
    sessionStorage.removeItem(AUTH_KEY)
    setIsAuthenticated(false)
    setLoginUsername("")
    setLoginPassword("")
  }

  // ── Dashboard state ───────────────────────────────────────────────────────
  const [projects, setProjects] = useState<Project[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [successMsg, setSuccessMsg] = useState("")
  const [errorMsg, setErrorMsg] = useState("")

  // Vercel Blob State
  const [blobs, setBlobs] = useState<BlobFile[]>([])
  const [isLoadingBlobs, setIsLoadingBlobs] = useState(false)
  const [isUploadingBlob, setIsUploadingBlob] = useState(false)
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null)
  const [uploadProgress, setUploadProgress] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const modalMultipleFileInputRef = useRef<HTMLInputElement>(null)
  const planningFileInputRef = useRef<HTMLInputElement>(null)
  const bannerFileInputRef = useRef<HTMLInputElement>(null)
  const heroFileInputRef = useRef<HTMLInputElement>(null)

  // Modal State for Create / Edit
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingProject, setEditingProject] = useState<Project | null>(null)
  const [isModalUploading, setIsModalUploading] = useState(false)
  const [isPlanningUploading, setIsPlanningUploading] = useState(false)
  const [isBannerUploading, setIsBannerUploading] = useState(false)
  const [manualPhotoUrl, setManualPhotoUrl] = useState("")
  const [manualPlanningUrl, setManualPlanningUrl] = useState("")

  // ── Hero Image state ──────────────────────────────────────────────────────
  const [heroImages, setHeroImages] = useState<HeroImageRecord[]>([])
  const [isLoadingHero, setIsLoadingHero] = useState(false)
  const [isUploadingHero, setIsUploadingHero] = useState(false)
  const [heroManualUrl, setHeroManualUrl] = useState("")
  const [heroManualTitle, setHeroManualTitle] = useState("")
  const [heroUploadTitle, setHeroUploadTitle] = useState("")
  const [editingHero, setEditingHero] = useState<HeroImageRecord | null>(null)
  const [editHeroUrl, setEditHeroUrl] = useState("")
  const [editHeroTitle, setEditHeroTitle] = useState("")
  const [isUpdatingHero, setIsUpdatingHero] = useState(false)
  const heroReplaceFileInputRef = useRef<HTMLInputElement>(null)

  // ── Service Cards state ───────────────────────────────────────────────────
  const [serviceCards, setServiceCards] = useState<ServiceCardRecord[]>([])
  const [isLoadingServices, setIsLoadingServices] = useState(false)
  const [editingServiceCard, setEditingServiceCard] = useState<ServiceCardRecord | null>(null)
  const [editServiceTitle, setEditServiceTitle] = useState("")
  const [editServiceSubtitle, setEditServiceSubtitle] = useState("")
  const [editServiceDesc, setEditServiceDesc] = useState("")
  const [editServiceHref, setEditServiceHref] = useState("")
  const [editServiceImageUrl, setEditServiceImageUrl] = useState("")
  const [isUpdatingService, setIsUpdatingService] = useState(false)
  const serviceCardReplaceFileInputRef = useRef<HTMLInputElement>(null)
  const [uploadingCardId, setUploadingCardId] = useState<string | null>(null)
  const serviceDirectFileInputRef = useRef<HTMLInputElement>(null)
  const [serviceDirectTargetId, setServiceDirectTargetId] = useState<string | null>(null)

  // Modal to add new service card
  const [isNewServiceModalOpen, setIsNewServiceModalOpen] = useState(false)
  const [newServiceTitle, setNewServiceTitle] = useState("")
  const [newServiceSubtitle, setNewServiceSubtitle] = useState("")
  const [newServiceDesc, setNewServiceDesc] = useState("")
  const [newServiceHref, setNewServiceHref] = useState("/services/residential")
  const [newServiceImageUrl, setNewServiceImageUrl] = useState("")
  const [isCreatingService, setIsCreatingService] = useState(false)

  // Active Tab: Projects vs Blob Storage vs Hero Images vs Services
  const [activeTab, setActiveTab] = useState<"projects" | "blob" | "hero" | "services">("projects")

  // Form State
  const [formData, setFormData] = useState<{
    bannerImage: string
    title: string
    clientName: string
    category: string
    location: string
    sqft: string
    image: string
    galleryImages: string[]
    planningImages: string[]
    timelineAgreement: string
    timelineStart: string
    timelineSixtyPercent: string
    timelineEnd: string
    timelineHandover: string
    teamMembersStr: string
    description: string
    fullDescription: string
    completionYear: string
    scopeOfWorkStr: string
    featured: boolean
  }>({
    bannerImage: "",
    title: "",
    clientName: "",
    category: "residential",
    location: "Dhaka, Bangladesh",
    sqft: "",
    image: "",
    galleryImages: [],
    planningImages: [],
    timelineAgreement: "",
    timelineStart: "",
    timelineSixtyPercent: "",
    timelineEnd: "",
    timelineHandover: "",
    teamMembersStr: "",
    description: "",
    fullDescription: "",
    completionYear: "2025",
    scopeOfWorkStr: "Space Planning, Custom Interior, Lighting",
    featured: false,
  })

  useEffect(() => {
    if (isAuthenticated) {
      fetchProjects()
      fetchBlobs()
      fetchHeroImages()
      fetchServiceCards()
    }
  }, [isAuthenticated])

  const fetchProjects = async () => {
    try {
      const data = await fetchProjectsFromDatabase()
      setProjects(data)
    } catch (err) {
      console.error("Error loading projects:", err)
      setProjects(getStoredProjects())
    }
  }

  const fetchBlobs = async () => {
    setIsLoadingBlobs(true)
    try {
      const res = await fetch("/api/upload", { cache: "no-store" })
      if (res.ok) {
        const data = await res.json()
        if (data.blobs) {
          setBlobs(data.blobs)
        }
      } else {
        const errData = await res.json().catch(() => ({}))
        setErrorMsg(errData.error || "Failed to fetch Vercel Blob assets.")
      }
    } catch (err: any) {
      console.error("Error fetching blobs:", err)
      setErrorMsg("Failed to fetch Vercel Blob assets. Please check network connection.")
    } finally {
      setIsLoadingBlobs(false)
    }
  }

  // ── Hero Image API helpers ─────────────────────────────────────────────────
  const fetchHeroImages = async () => {
    setIsLoadingHero(true)
    try {
      const res = await fetch("/api/hero-images?all=true", { cache: "no-store" })
      const json = await res.json()
      if (json.success) setHeroImages(json.data)
    } catch (err) {
      console.error("Failed to load hero images:", err)
    } finally {
      setIsLoadingHero(false)
    }
  }

  const handleAddHeroByUrl = async () => {
    const url = heroManualUrl.trim()
    if (!url) return
    try {
      const res = await fetch("/api/hero-images", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, title: heroManualTitle.trim() || null }),
      })
      if (res.ok) {
        setHeroManualUrl("")
        setHeroManualTitle("")
        setSuccessMsg("Hero image added!")
        await fetchHeroImages()
      } else {
        const e = await res.json()
        setErrorMsg(e.error || "Failed to add hero image.")
      }
    } catch {
      setErrorMsg("Network error while adding hero image.")
    } finally {
      setTimeout(() => setSuccessMsg(""), 4000)
      setTimeout(() => setErrorMsg(""), 4000)
    }
  }

  const handleHeroFileUpload = async (file: File) => {
    if (!file) return
    setIsUploadingHero(true)
    try {
      const form = new FormData()
      form.append("file", file)
      form.append("category", "hero")
      form.append("title", heroUploadTitle || file.name)
      const uploadRes = await fetch("/api/upload", { method: "POST", body: form })
      if (!uploadRes.ok) {
        const e = await uploadRes.json()
        throw new Error(e.error || "Upload failed")
      }
      const { url } = await uploadRes.json()
      // Now register it as a hero image
      const addRes = await fetch("/api/hero-images", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, title: heroUploadTitle || file.name }),
      })
      if (!addRes.ok) throw new Error("Uploaded but failed to register as hero image")
      setHeroUploadTitle("")
      setSuccessMsg(`"${file.name}" uploaded and added to Hero Section!`)
      await fetchHeroImages()
      await fetchBlobs()
    } catch (err: any) {
      setErrorMsg(err.message || "Hero upload failed.")
    } finally {
      setIsUploadingHero(false)
      setTimeout(() => setSuccessMsg(""), 5000)
      setTimeout(() => setErrorMsg(""), 5000)
    }
  }

  const handleDeleteHeroImage = async (id: string) => {
    if (!confirm("Remove this image from the Hero Section?")) return
    try {
      const res = await fetch(`/api/hero-images/${id}`, { method: "DELETE" })
      if (res.ok) {
        setHeroImages((prev) => prev.filter((h) => h.id !== id))
        setSuccessMsg("Hero image removed.")
      } else {
        setErrorMsg("Failed to remove hero image.")
      }
    } catch {
      setErrorMsg("Network error.")
    } finally {
      setTimeout(() => setSuccessMsg(""), 4000)
      setTimeout(() => setErrorMsg(""), 4000)
    }
  }

  const handleToggleHeroActive = async (img: HeroImageRecord) => {
    try {
      const res = await fetch(`/api/hero-images/${img.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ active: !img.active }),
      })
      if (res.ok) {
        setHeroImages((prev) =>
          prev.map((h) => (h.id === img.id ? { ...h, active: !h.active } : h))
        )
      }
    } catch {
      setErrorMsg("Failed to toggle image visibility.")
      setTimeout(() => setErrorMsg(""), 4000)
    }
  }

  const handleOpenEditHero = (img: HeroImageRecord) => {
    setEditingHero(img)
    setEditHeroUrl(img.url)
    setEditHeroTitle(img.title || "")
  }

  const handleReplaceHeroFile = async (file: File) => {
    if (!file) return
    setIsUpdatingHero(true)
    try {
      const form = new FormData()
      form.append("file", file)
      form.append("category", "hero")
      form.append("title", editHeroTitle || file.name)
      const uploadRes = await fetch("/api/upload", { method: "POST", body: form })
      if (!uploadRes.ok) {
        const e = await uploadRes.json().catch(() => ({}))
        throw new Error(e.error || "Upload failed")
      }
      const { url } = await uploadRes.json()
      setEditHeroUrl(url)
      setSuccessMsg(`Replacement image "${file.name}" uploaded. Click Save Changes to apply.`)
      await fetchBlobs()
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to upload replacement image.")
    } finally {
      setIsUpdatingHero(false)
      setTimeout(() => setSuccessMsg(""), 4000)
      setTimeout(() => setErrorMsg(""), 4000)
    }
  }

  const handleSaveHeroEdit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingHero || !editHeroUrl.trim()) return
    setIsUpdatingHero(true)
    try {
      const res = await fetch(`/api/hero-images/${editingHero.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: editHeroUrl.trim(),
          title: editHeroTitle.trim() || null,
        }),
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.error || "Failed to update hero image.")
      }
      const updated = await res.json()
      setHeroImages((prev) =>
        prev.map((h) => (h.id === editingHero.id ? updated : h))
      )
      setEditingHero(null)
      setSuccessMsg("Hero image updated! Changes are now live on the Home Page.")
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to update hero image.")
    } finally {
      setIsUpdatingHero(false)
      setTimeout(() => setSuccessMsg(""), 4000)
      setTimeout(() => setErrorMsg(""), 4000)
    }
  }

  // ── Service Cards API helpers ──────────────────────────────────────────────
  const fetchServiceCards = async () => {
    setIsLoadingServices(true)
    try {
      const res = await fetch("/api/service-cards?all=true", { cache: "no-store" })
      const json = await res.json()
      if (json.success && Array.isArray(json.data)) {
        setServiceCards(json.data)
      }
    } catch (err) {
      console.error("Failed to load service cards:", err)
    } finally {
      setIsLoadingServices(false)
    }
  }

  const handleDirectServiceImageUpload = async (cardId: string, file: File) => {
    if (!file || !cardId) return
    setUploadingCardId(cardId)
    try {
      const form = new FormData()
      form.append("file", file)
      form.append("category", "services")
      form.append("title", `service-${cardId}-${file.name}`)
      const uploadRes = await fetch("/api/upload", { method: "POST", body: form })
      if (!uploadRes.ok) {
        const e = await uploadRes.json().catch(() => ({}))
        throw new Error(e.error || "Failed to upload image")
      }
      const { url } = await uploadRes.json()

      // Update card imageUrl
      const patchRes = await fetch(`/api/service-cards/${cardId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageUrl: url }),
      })
      if (!patchRes.ok) throw new Error("Image uploaded but failed to link to service card")
      const updated = await patchRes.json()
      setServiceCards((prev) => prev.map((c) => (c.id === cardId ? updated.data : c)))
      setSuccessMsg(`Image uploaded & updated for service card!`)
      await fetchBlobs()
    } catch (err: any) {
      setErrorMsg(err.message || "Service image upload failed.")
    } finally {
      setUploadingCardId(null)
      setTimeout(() => setSuccessMsg(""), 4000)
      setTimeout(() => setErrorMsg(""), 4000)
    }
  }

  const handleToggleServiceActive = async (card: ServiceCardRecord) => {
    try {
      const res = await fetch(`/api/service-cards/${card.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ active: !card.active }),
      })
      if (res.ok) {
        setServiceCards((prev) =>
          prev.map((c) => (c.id === card.id ? { ...c, active: !c.active } : c))
        )
      }
    } catch {
      setErrorMsg("Failed to toggle service card visibility.")
      setTimeout(() => setErrorMsg(""), 4000)
    }
  }

  const handleDeleteServiceCard = async (id: string, title: string) => {
    if (!confirm(`Delete "${title}" service card?`)) return
    try {
      const res = await fetch(`/api/service-cards/${id}`, { method: "DELETE" })
      if (res.ok) {
        setServiceCards((prev) => prev.filter((c) => c.id !== id))
        setSuccessMsg(`"${title}" deleted successfully.`)
      } else {
        setErrorMsg("Failed to delete service card.")
      }
    } catch {
      setErrorMsg("Network error.")
    } finally {
      setTimeout(() => setSuccessMsg(""), 4000)
      setTimeout(() => setErrorMsg(""), 4000)
    }
  }

  const handleOpenEditServiceModal = (card: ServiceCardRecord) => {
    setEditingServiceCard(card)
    setEditServiceTitle(card.title)
    setEditServiceSubtitle(card.subtitle || "")
    setEditServiceDesc(card.description)
    setEditServiceHref(card.href)
    setEditServiceImageUrl(card.imageUrl || "")
  }

  const handleSaveServiceEdit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingServiceCard) return
    setIsUpdatingService(true)
    try {
      const res = await fetch(`/api/service-cards/${editingServiceCard.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: editServiceTitle.trim(),
          subtitle: editServiceSubtitle.trim() || null,
          description: editServiceDesc.trim(),
          href: editServiceHref.trim(),
          imageUrl: editServiceImageUrl.trim() || null,
        }),
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.error || "Failed to update service card")
      }
      const updated = await res.json()
      setServiceCards((prev) =>
        prev.map((c) => (c.id === editingServiceCard.id ? updated.data : c))
      )
      setEditingServiceCard(null)
      setSuccessMsg("Service card updated! Live immediately on Home Page.")
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to update service card.")
    } finally {
      setIsUpdatingService(false)
      setTimeout(() => setSuccessMsg(""), 4000)
      setTimeout(() => setErrorMsg(""), 4000)
    }
  }

  const handleCreateServiceCard = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newServiceTitle.trim() || !newServiceDesc.trim()) return
    setIsCreatingService(true)
    try {
      const res = await fetch("/api/service-cards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newServiceTitle.trim(),
          subtitle: newServiceSubtitle.trim() || null,
          description: newServiceDesc.trim(),
          href: newServiceHref.trim() || "/services/residential",
          imageUrl: newServiceImageUrl.trim() || null,
        }),
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.error || "Failed to create service card")
      }
      setNewServiceTitle("")
      setNewServiceSubtitle("")
      setNewServiceDesc("")
      setNewServiceHref("/services/residential")
      setNewServiceImageUrl("")
      setIsNewServiceModalOpen(false)
      setSuccessMsg("New Service Card added!")
      await fetchServiceCards()
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to create service card.")
    } finally {
      setIsCreatingService(false)
      setTimeout(() => setSuccessMsg(""), 4000)
      setTimeout(() => setErrorMsg(""), 4000)
    }
  }

  // Upload single or multiple files to Vercel Blob
  const handleBlobMultipleFilesUpload = async (files: FileList | File[]) => {
    if (!files || files.length === 0) return

    setIsModalUploading(true)
    setUploadProgress(`Uploading ${files.length} photo(s) to Vercel Blob...`)

    try {
      const uploadPromises = Array.from(files).map(async (file) => {
        const data = new FormData()
        data.append("file", file)
        const res = await fetch("/api/upload", {
          method: "POST",
          body: data,
        })
        if (!res.ok) {
          const errBody = await res.json().catch(() => ({}))
          throw new Error(errBody.error || `Failed to upload ${file.name}`)
        }
        return (await res.json()) as { url: string }
      })

      const results = await Promise.all(uploadPromises)
      const newUrls = results.map((r) => r.url).filter(Boolean)

      if (newUrls.length > 0) {
        setFormData((prev) => {
          const updatedGallery = [...prev.galleryImages, ...newUrls]
          const updatedMainImage = prev.image ? prev.image : newUrls[0]
          return {
            ...prev,
            image: updatedMainImage,
            galleryImages: updatedGallery,
          }
        })
        setSuccessMsg(`Successfully uploaded ${newUrls.length} photo(s) to Vercel Blob!`)
        fetchBlobs()
      }
    } catch (err: any) {
      console.error("Multiple upload error:", err)
      setErrorMsg(err.message || "Failed uploading photos to Blob store.")
      setTimeout(() => setErrorMsg(""), 6000)
    } finally {
      setIsModalUploading(false)
      setUploadProgress(null)
      setTimeout(() => setSuccessMsg(""), 5000)
    }
  }

  const handleBannerFileUpload = async (file: File) => {
    if (!file) return
    setIsBannerUploading(true)
    try {
      const data = new FormData()
      data.append("file", file)
      data.append("folder", "projects")
      const res = await fetch("/api/upload", {
        method: "POST",
        body: data,
      })
      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}))
        throw new Error(errBody.error || "Failed to upload banner image")
      }
      const result = (await res.json()) as { url: string }
      if (result.url) {
        setFormData((prev) => ({
          ...prev,
          bannerImage: result.url,
          image: prev.image || result.url,
        }))
        setSuccessMsg("Banner image uploaded to Vercel Blob!")
        fetchBlobs()
      }
    } catch (err: any) {
      setErrorMsg(err.message || "Failed uploading banner image.")
      setTimeout(() => setErrorMsg(""), 5000)
    } finally {
      setIsBannerUploading(false)
      setTimeout(() => setSuccessMsg(""), 4000)
    }
  }

  // Upload one or more 2D drawings / floor plans to Vercel Blob
  const handlePlanningFilesUpload = async (files: FileList | File[]) => {
    if (!files || files.length === 0) return

    setIsPlanningUploading(true)
    setUploadProgress(`Uploading ${files.length} planning image(s) to Vercel Blob...`)

    try {
      const uploadPromises = Array.from(files).map(async (file) => {
        const data = new FormData()
        data.append("file", file)
        data.append("category", "planning")
        data.append("title", file.name)
        const res = await fetch("/api/upload", {
          method: "POST",
          body: data,
        })
        if (!res.ok) {
          const errBody = await res.json().catch(() => ({}))
          throw new Error(errBody.error || `Failed to upload ${file.name}`)
        }
        return (await res.json()) as { url: string }
      })

      const results = await Promise.all(uploadPromises)
      const newUrls = results.map((r) => r.url).filter(Boolean)

      if (newUrls.length > 0) {
        setFormData((prev) => ({
          ...prev,
          planningImages: [...prev.planningImages, ...newUrls],
        }))
        setSuccessMsg(`Successfully uploaded ${newUrls.length} planning image(s)!`)
        fetchBlobs()
      }
    } catch (err: any) {
      console.error("Planning upload error:", err)
      setErrorMsg(err.message || "Failed uploading planning images to Blob store.")
    } finally {
      setIsPlanningUploading(false)
      setUploadProgress(null)
      setTimeout(() => setSuccessMsg(""), 5000)
      setTimeout(() => setErrorMsg(""), 6000)
    }
  }

  const handleAddManualPlanningImage = () => {
    if (!manualPlanningUrl.trim()) return
    const url = manualPlanningUrl.trim()
    setFormData((prev) => ({
      ...prev,
      planningImages: prev.planningImages.includes(url)
        ? prev.planningImages
        : [...prev.planningImages, url],
    }))
    setManualPlanningUrl("")
  }

  const handleRemovePlanningImage = (urlToRemove: string) => {
    setFormData((prev) => ({
      ...prev,
      planningImages: prev.planningImages.filter((u) => u !== urlToRemove),
    }))
  }

  const handleBlobSingleFileUpload = async (file: File) => {
    if (!file) return

    setIsUploadingBlob(true)
    setUploadProgress(`Uploading ${file.name}...`)

    try {
      const data = new FormData()
      data.append("file", file)

      const res = await fetch("/api/upload", {
        method: "POST",
        body: data,
      })

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}))
        throw new Error(errorData.error || "Failed to upload file to Vercel Blob")
      }

      const uploadedBlob = await res.json()

      if (uploadedBlob?.url) {
        setSuccessMsg(`File "${file.name}" uploaded to Vercel Blob successfully!`)
        fetchBlobs()
      }
    } catch (err: any) {
      console.error("Blob upload error:", err)
      setErrorMsg(err.message || "Upload failed. Please check your Vercel Blob connection token.")
      setTimeout(() => setErrorMsg(""), 6000)
    } finally {
      setIsUploadingBlob(false)
      setUploadProgress(null)
      setTimeout(() => setSuccessMsg(""), 5000)
    }
  }

  const handleDeleteBlob = async (blobUrl: string, pathname: string) => {
    if (!confirm(`Are you sure you want to delete "${pathname}" from Vercel Blob?`)) return

    try {
      const res = await fetch(`/api/upload?url=${encodeURIComponent(blobUrl)}`, {
        method: "DELETE",
      })

      if (res.ok) {
        setSuccessMsg(`File deleted from Vercel Blob.`)
        setBlobs((prev) => prev.filter((b) => b.url !== blobUrl))
      } else {
        throw new Error("Failed to delete file")
      }
    } catch (err: any) {
      setErrorMsg("Could not delete blob file.")
      setTimeout(() => setErrorMsg(""), 4000)
    } finally {
      setTimeout(() => setSuccessMsg(""), 4000)
    }
  }

  const handleCopyUrl = (url: string) => {
    navigator.clipboard.writeText(url)
    setCopiedUrl(url)
    setTimeout(() => setCopiedUrl(null), 3000)
  }

  const handleOpenCreateModal = () => {
    setEditingProject(null)
    setFormData({
      bannerImage: "",
      title: "",
      clientName: "",
      category: "residential",
      location: "Dhaka, Bangladesh",
      sqft: "",
      image: "",
      galleryImages: [],
      planningImages: [],
      timelineAgreement: "",
      timelineStart: "",
      timelineSixtyPercent: "",
      timelineEnd: "",
      timelineHandover: "",
      teamMembersStr: "",
      description: "",
      fullDescription: "",
      completionYear: "2025",
      scopeOfWorkStr: "Space Planning, Custom Interior, Lighting Architecture",
      featured: false,
    })
    setManualPhotoUrl("")
    setManualPlanningUrl("")
    setIsModalOpen(true)
  }

  const handleOpenEditModal = (proj: Project) => {
    setEditingProject(proj)
    const gallery = proj.galleryImages && proj.galleryImages.length > 0 
      ? proj.galleryImages 
      : (proj.image ? [proj.image] : [])

    setFormData({
      bannerImage: proj.bannerImage || "",
      title: proj.title,
      clientName: proj.clientName || "",
      category: proj.category,
      location: proj.location,
      sqft: proj.sqft || "",
      image: proj.image,
      galleryImages: gallery,
      planningImages: proj.planningImages || [],
      timelineAgreement: proj.timelineAgreement || "",
      timelineStart: proj.timelineStart || "",
      timelineSixtyPercent: proj.timelineSixtyPercent || "",
      timelineEnd: proj.timelineEnd || "",
      timelineHandover: proj.timelineHandover || "",
      teamMembersStr: proj.teamMembers ? proj.teamMembers.join(", ") : "",
      description: proj.description,
      fullDescription: proj.fullDescription || "",
      completionYear: proj.completionYear || "2025",
      scopeOfWorkStr: proj.scopeOfWork ? proj.scopeOfWork.join(", ") : "",
      featured: !!proj.featured,
    })
    setManualPhotoUrl("")
    setManualPlanningUrl("")
    setIsModalOpen(true)
  }

  const handleAddManualPhoto = () => {
    if (!manualPhotoUrl.trim()) return
    const url = manualPhotoUrl.trim()
    setFormData((prev) => ({
      ...prev,
      image: prev.image ? prev.image : url,
      galleryImages: prev.galleryImages.includes(url) ? prev.galleryImages : [...prev.galleryImages, url],
    }))
    setManualPhotoUrl("")
  }

  const handleRemovePhoto = (urlToRemove: string) => {
    setFormData((prev) => {
      const newGallery = prev.galleryImages.filter((u) => u !== urlToRemove)
      const newMain = prev.image === urlToRemove ? (newGallery[0] || "") : prev.image
      return {
        ...prev,
        image: newMain,
        galleryImages: newGallery,
      }
    })
  }

  const handleSetCoverPhoto = (url: string) => {
    setFormData((prev) => ({
      ...prev,
      image: url,
    }))
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()

    const scopeArray = formData.scopeOfWorkStr
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s.length > 0)

    const teamArray = formData.teamMembersStr
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s.length > 0)

    const mainCover =
      formData.image ||
      formData.bannerImage ||
      (formData.galleryImages.length > 0 ? formData.galleryImages[0] : "/placeholder.svg")
    const fullGallery =
      formData.galleryImages.length > 0 ? formData.galleryImages : [mainCover]

    try {
      const payload: Partial<Project> = {
        id: editingProject ? editingProject.id : undefined,
        bannerImage: formData.bannerImage || mainCover,
        title: formData.title,
        clientName: formData.clientName,
        category: formData.category,
        location: formData.location,
        sqft: formData.sqft,
        image: mainCover,
        galleryImages: fullGallery,
        planningImages: formData.planningImages,
        timelineAgreement: formData.timelineAgreement,
        timelineStart: formData.timelineStart,
        timelineSixtyPercent: formData.timelineSixtyPercent,
        timelineEnd: formData.timelineEnd,
        timelineHandover: formData.timelineHandover,
        teamMembers: teamArray,
        description: formData.description,
        fullDescription: formData.fullDescription,
        completionYear: formData.completionYear,
        scopeOfWork: scopeArray,
        featured: formData.featured,
      }

      await saveProjectToDatabase(payload)
      await fetchProjects()
      setIsModalOpen(false)
      setSuccessMsg(
        editingProject
          ? `Project "${formData.title}" updated in Neon database!`
          : `New project "${formData.title}" saved to Neon database!`
      )
    } catch (err: any) {
      console.error("Save error:", err)
      setErrorMsg(err.message || "Failed to save project to Neon database.")
    } finally {
      setTimeout(() => setSuccessMsg(""), 4000)
    }
  }

  const handleDelete = async (id: number, title: string) => {
    if (confirm(`Are you sure you want to delete "${title}"?`)) {
      try {
        await deleteProjectFromDatabase(id)
        await fetchProjects()
        setSuccessMsg(`Project "${title}" deleted from Neon database successfully.`)
      } catch (err: any) {
        console.error("Delete error:", err)
        setErrorMsg(err.message || "Failed to delete project.")
      } finally {
        setTimeout(() => setSuccessMsg(""), 4000)
      }
    }
  }

  const handleClearAllProjects = async () => {
    if (
      confirm(
        "Are you sure you want to remove ALL projects? This will delete all projects from Neon database."
      )
    ) {
      try {
        for (const p of projects) {
          await deleteProjectFromDatabase(p.id)
        }
        await fetchProjects()
        setSuccessMsg("All projects removed successfully. Portfolio is now empty.")
      } catch (err: any) {
        setErrorMsg(err.message || "Failed to remove projects.")
      } finally {
        setTimeout(() => setSuccessMsg(""), 4000)
      }
    }
  }

  const handleSyncBlobsToProjects = async () => {
    if (blobs.length === 0) {
      setErrorMsg("No Blob assets found to sync. Please fetch or upload files first.")
      setTimeout(() => setErrorMsg(""), 4000)
      return
    }

    const imageBlobs = blobs.filter(
      (b) =>
        /\.(jpg|jpeg|png|webp|avif|gif|svg)(\?.*)?$/i.test(b.pathname) ||
        /\.(jpg|jpeg|png|webp|avif|gif|svg)(\?.*)?$/i.test(b.url)
    )

    if (imageBlobs.length === 0) {
      setErrorMsg("No image files found in Vercel Blob storage.")
      setTimeout(() => setErrorMsg(""), 4000)
      return
    }

    try {
      setSuccessMsg("Syncing Blob images into Neon PostgreSQL projects...")
      for (let index = 0; index < imageBlobs.length; index++) {
        const blob = imageBlobs[index]
        const rawName = blob.pathname.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ")
        const formattedTitle = rawName.charAt(0).toUpperCase() + rawName.slice(1)
        await saveProjectToDatabase({
          title: formattedTitle,
          category: index % 2 === 0 ? "residential" : "commercial",
          location: "Dhaka, Bangladesh",
          image: blob.url,
          galleryImages: [blob.url],
          description: `Bespoke interior design architecture for ${formattedTitle}.`,
          fullDescription: `Luxury interior design showcase featuring ${formattedTitle}, hosted on Vercel Blob Cloud Storage and saved in Neon PostgreSQL.`,
          clientName: "Private Client",
          completionYear: "2025",
          scopeOfWork: ["Space Planning", "Custom Interior", "Lighting Architecture"],
          featured: index < 4,
        })
      }
      await fetchProjects()
      setSuccessMsg(`Successfully synced ${imageBlobs.length} projects to Neon PostgreSQL!`)
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to sync projects to database.")
    } finally {
      setTimeout(() => setSuccessMsg(""), 5000)
    }
  }

  const filteredProjects = projects.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory =
      categoryFilter === "all" || p.category.toLowerCase() === categoryFilter.toLowerCase()
    return matchesSearch && matchesCategory
  })

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + " B"
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB"
    return (bytes / (1024 * 1024)).toFixed(1) + " MB"
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-brand-slate text-white font-sans selection:bg-brand-slate selection:text-white">
      {/* ── LOGIN WALL ─────────────────────────────────────────────── */}
      {!isAuthenticated && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-brand-slate">
          {/* glow blobs */}
          <div className="pointer-events-none absolute left-1/4 top-0 h-[500px] w-[500px] rounded-full bg-brand-slate-medium/10 blur-[120px]" />
          <div className="pointer-events-none absolute bottom-0 right-1/4 h-[500px] w-[500px] rounded-full bg-brand-slate/40 blur-[120px]" />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative w-full max-w-md mx-4 bg-brand-slate border border-brand-slate-medium/30 rounded-3xl p-6 sm:p-10 shadow-2xl"
          >
            {/* Logo */}
            <div className="flex justify-center mb-8">
              <Image
                src="/LogoAndIcon/Interior Concepts dark Logo veritcal.png"
                alt="Interior Concepts Studio"
                width={180}
                height={60}
                className="h-14 w-auto"
              />
            </div>

            <div className="mb-8 text-center">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-slate-medium/15 border border-brand-slate-medium/30 text-brand-slate-light text-xs font-semibold uppercase tracking-widest mb-3">
                <Lock className="w-3.5 h-3.5" />
                Admin Access
              </div>
              <h1 className="font-serif text-3xl font-light text-white">Settings Login</h1>
              <p className="text-white/50 text-sm mt-1">Interior Concepts Studio — Control Desk</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-2">
                  Username
                </label>
                <input
                  type="text"
                  autoComplete="username"
                  required
                  value={loginUsername}
                  onChange={(e) => setLoginUsername(e.target.value)}
                  placeholder="Enter username"
                  className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-brand-slate-medium transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 pr-11 text-sm text-white placeholder-white/30 focus:outline-none focus:border-brand-slate-medium transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/70 transition"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {loginError && (
                <motion.p
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-400 text-sm flex items-center gap-2"
                >
                  <Info className="w-4 h-4 shrink-0" />
                  {loginError}
                </motion.p>
              )}

              <Button
                type="submit"
                disabled={isLoggingIn}
                className="w-full bg-brand-slate hover:bg-brand-slate text-white font-semibold py-3.5 rounded-xl shadow-lg transition-all mt-2 flex items-center justify-center gap-2"
              >
                {isLoggingIn ? (
                  <><Loader2 className="w-4 h-4 animate-spin" /> Verifying...</>
                ) : (
                  <><ShieldCheck className="w-4 h-4" /> Login</>
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      )}

      {/* ── AUTHENTICATED DASHBOARD ────────────────────────────────── */}
      {isAuthenticated && (
      <div className="pt-20 sm:pt-24 pb-16 sm:pb-24 relative">
      {/* Subtle Background Glow Elements */}
      <div className="fixed top-0 left-1/4 w-[600px] h-[600px] bg-brand-slate-medium/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="fixed bottom-0 right-1/4 w-[600px] h-[600px] bg-brand-slate/40 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Admin Header Section */}
        <div className="relative border-b border-white/10 pb-10 mb-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-brand-slate-medium/15 border border-brand-slate-medium/30 text-brand-slate-light text-xs font-semibold uppercase tracking-widest">
                  <Sparkles className="w-3.5 h-3.5 text-brand-slate-light" />
                  <span>Interior Concepts Control Desk</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/50 hover:text-red-400 hover:border-red-500/40 text-xs font-medium transition-all"
                >
                  <LogOut className="w-3.5 h-3.5" /> Logout
                </button>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-light text-white tracking-tight">
                Project & Asset Management
              </h1>
              <p className="text-white/70 text-base sm:text-lg font-light max-w-2xl leading-relaxed">
                Add projects with multiple high-resolution photos uploaded directly to Vercel Blob Storage.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <Link href="/projects#project-gallery" target="_blank">
                <Button className="bg-white/5 border border-white/15 text-white hover:bg-white/10 font-medium text-xs sm:text-sm px-4 sm:px-5 py-2.5 sm:py-3 h-auto rounded-full transition-all flex items-center gap-2">
                  <Eye className="w-4 h-4 text-brand-slate-light" />
                  View Live Site
                </Button>
              </Link>

              <Button
                onClick={handleSyncBlobsToProjects}
                className="bg-brand-slate border border-brand-slate-medium/40 text-brand-slate-light hover:bg-brand-slate font-medium text-xs sm:text-sm px-4 sm:px-5 py-2.5 sm:py-3 h-auto rounded-full transition-all flex items-center gap-2"
              >
                <RefreshCw className="w-4 h-4 text-brand-slate-light" />
                Sync Blobs to Projects
              </Button>

              <Button
                onClick={handleClearAllProjects}
                className="bg-red-950/40 border border-red-500/30 text-red-300 hover:bg-red-900/60 hover:text-white font-medium text-xs sm:text-sm px-4 sm:px-5 py-2.5 sm:py-3 h-auto rounded-full transition-all flex items-center gap-2"
              >
                <Trash2 className="w-4 h-4 text-red-400" />
                Clear All Projects
              </Button>

              <Button
                onClick={handleOpenCreateModal}
                className="bg-brand-slate hover:bg-brand-slate text-white font-semibold text-xs sm:text-sm px-5 sm:px-7 py-2.5 sm:py-3 h-auto rounded-full shadow-lg hover:shadow-brand-slate-medium/25 transition-all flex items-center gap-2"
              >
                <Plus className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
                New Project
              </Button>
            </div>
          </div>
        </div>

        {/* System Alert Messages */}
        <AnimatePresence>
          {successMsg && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-8 p-5 rounded-2xl bg-brand-slate border border-brand-slate-medium/40 text-white font-medium text-sm flex items-center justify-between shadow-xl"
            >
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-slate-light shrink-0" />
                <span>{successMsg}</span>
              </div>
              <button onClick={() => setSuccessMsg("")} className="text-white/60 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          )}

          {errorMsg && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-8 p-5 rounded-2xl bg-red-950/70 border border-red-500/50 text-red-200 font-medium text-sm flex items-center justify-between shadow-xl"
            >
              <div className="flex items-center gap-3">
                <Info className="w-5 h-5 text-red-400 shrink-0" />
                <span>{errorMsg}</span>
              </div>
              <button onClick={() => setErrorMsg("")} className="text-red-300 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dashboard Analytics & Status Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-12">
          <div className="p-6 rounded-2xl bg-black/40 border border-white/10 backdrop-blur-md space-y-2">
            <span className="text-xs uppercase tracking-widest text-brand-slate-light font-semibold block">
              Total Projects
            </span>
            <div className="text-3xl sm:text-4xl font-serif text-white font-light">
              {projects.length}
            </div>
            <p className="text-xs text-white/50">Active in database</p>
          </div>

          <div className="p-6 rounded-2xl bg-black/40 border border-white/10 backdrop-blur-md space-y-2">
            <span className="text-xs uppercase tracking-widest text-brand-slate-light font-semibold block">
              Residential
            </span>
            <div className="text-3xl sm:text-4xl font-serif text-white font-light">
              {projects.filter((p) => p.category === "residential").length}
            </div>
            <p className="text-xs text-white/50">Homes & Villas</p>
          </div>

          <div className="p-6 rounded-2xl bg-black/40 border border-white/10 backdrop-blur-md space-y-2">
            <span className="text-xs uppercase tracking-widest text-brand-slate-light font-semibold block">
              Commercial
            </span>
            <div className="text-3xl sm:text-4xl font-serif text-white font-light">
              {projects.filter((p) => p.category === "commercial").length}
            </div>
            <p className="text-xs text-white/50">Offices & Lounges</p>
          </div>

          <div className="p-6 rounded-2xl bg-gradient-to-br from-brand-slate to-black border border-brand-slate-medium/30 backdrop-blur-md space-y-2">
            <span className="text-xs uppercase tracking-widest text-brand-slate-light font-semibold block flex items-center gap-1.5">
              <CloudUpload className="w-3.5 h-3.5 text-brand-slate-light" /> Vercel Blob
            </span>
            <div className="text-3xl sm:text-4xl font-serif text-white font-light">
              {blobs.length} <span className="text-xs font-sans text-white/50">files</span>
            </div>
            <p className="text-xs text-brand-slate-light/90">Cloud asset bucket</p>
          </div>
        </div>

        {/* Tab Selector: Projects vs Blob Storage */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 border-b border-white/10 mb-8 sm:mb-10 pb-4">
          <button
            onClick={() => setActiveTab("projects")}
            className={`px-4 py-2.5 sm:px-5 sm:py-3 rounded-full text-xs sm:text-sm font-medium transition-all flex items-center gap-2 ${
              activeTab === "projects"
                ? "bg-brand-slate text-white border border-brand-slate-medium/50 shadow-md"
                : "bg-black/30 text-white/60 hover:text-white border border-white/5"
            }`}
          >
            <Database className="w-4 h-4 text-brand-slate-light" />
            <span>Portfolio Projects ({projects.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("blob")}
            className={`px-4 py-2.5 sm:px-5 sm:py-3 rounded-full text-xs sm:text-sm font-medium transition-all flex items-center gap-2 ${
              activeTab === "blob"
                ? "bg-brand-slate text-white border border-brand-slate-medium/50 shadow-md"
                : "bg-black/30 text-white/60 hover:text-white border border-white/5"
            }`}
          >
            <CloudUpload className="w-4 h-4 text-brand-slate-light" />
            <span>Media Library ({blobs.length})</span>
          </button>

          <button
            onClick={() => { setActiveTab("hero"); fetchHeroImages() }}
            className={`px-4 py-2.5 sm:px-5 sm:py-3 rounded-full text-xs sm:text-sm font-medium transition-all flex items-center gap-2 ${
              activeTab === "hero"
                ? "bg-brand-slate text-white border border-brand-slate-medium/50 shadow-md"
                : "bg-black/30 text-white/60 hover:text-white border border-white/5"
            }`}
          >
            <LayoutDashboard className="w-4 h-4 text-brand-slate-light" />
            <span>Hero Images ({heroImages.length})</span>
          </button>

          <button
            onClick={() => { setActiveTab("services"); fetchServiceCards() }}
            className={`px-4 py-2.5 sm:px-5 sm:py-3 rounded-full text-xs sm:text-sm font-medium transition-all flex items-center gap-2 ${
              activeTab === "services"
                ? "bg-brand-slate text-white border border-brand-slate-medium/50 shadow-md"
                : "bg-black/30 text-white/60 hover:text-white border border-white/5"
            }`}
          >
            <Briefcase className="w-4 h-4 text-brand-slate-light" />
            <span>What We Offer ({serviceCards.length})</span>
          </button>
        </div>

        {/* TAB 1: PORTFOLIO PROJECTS */}
        {activeTab === "projects" && (
          <div className="space-y-8">
            {/* Filter & Search Controls */}
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 p-4 rounded-2xl bg-black/40 border border-white/10 backdrop-blur-md">
              <div className="relative w-full md:w-96">
                <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
                <input
                  type="text"
                  placeholder="Search project title or location..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-full pl-11 pr-4 py-2.5 text-sm text-white placeholder-white/40 focus:outline-none focus:border-brand-slate-medium transition-colors"
                />
              </div>

              <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
                {["all", "residential", "commercial", "renovation", "furniture"].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider capitalize transition-all shrink-0 ${
                      categoryFilter === cat
                        ? "bg-brand-slate text-white"
                        : "bg-white/5 text-white/70 hover:text-white border border-white/10"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Project Grid (Output Display Sections arranged in project page order) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project) => {
                const gallery =
                  project.galleryImages && project.galleryImages.length > 0
                    ? project.galleryImages
                    : project.image
                    ? [project.image]
                    : []
                const photoCount = gallery.length
                const planning = project.planningImages || []
                const bannerUrl = project.bannerImage || project.image || "/placeholder.svg"
                const timelineFilled = [
                  { label: "Agreement", val: project.timelineAgreement },
                  { label: "Start", val: project.timelineStart },
                  { label: "60%", val: project.timelineSixtyPercent },
                  { label: "End", val: project.timelineEnd },
                  { label: "Handover", val: project.timelineHandover },
                ]

                return (
                  <div
                    key={project.id}
                    className="bg-black/50 border border-white/10 hover:border-brand-slate-medium/60 rounded-3xl overflow-hidden flex flex-col justify-between group transition-all duration-300 shadow-xl"
                  >
                    <div>
                      {/* 1. Banner of the project */}
                      <div className="relative aspect-[16/9] w-full overflow-hidden bg-black/80 border-b border-white/10">
                        <Image
                          src={bannerUrl}
                          alt={`${project.title} banner`}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-700"
                          unoptimized
                        />
                        <div className="absolute top-3 left-3 bg-brand-slate/90 backdrop-blur-md border border-white/15 text-white px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider">
                          {project.category}
                        </div>

                        {project.featured && (
                          <div className="absolute top-3 right-3 bg-brand-slate text-white font-semibold px-3 py-1 rounded-full text-[11px] uppercase tracking-wider shadow-md">
                            Featured
                          </div>
                        )}
                      </div>

                      <div className="p-6 space-y-4">
                        {/* 2. Project Name, Client Name */}
                        <div className="space-y-1">
                          <h3 className="font-serif text-xl font-light text-white leading-snug line-clamp-1">
                            {project.title}
                          </h3>
                          <p className="text-xs text-brand-slate-light flex items-center gap-1.5">
                            <User className="w-3.5 h-3.5 shrink-0" />
                            <span>Client: {project.clientName || "Private Client"}</span>
                          </p>
                        </div>

                        {/* 3. Project Location & 4. Project SQFT */}
                        <div className="grid grid-cols-2 gap-2 text-xs text-white/80 bg-white/5 border border-white/10 rounded-xl p-3">
                          <div className="flex items-center gap-1.5 truncate">
                            <MapPin className="w-3.5 h-3.5 text-brand-slate-light shrink-0" />
                            <span className="truncate">{project.location}</span>
                          </div>
                          <div className="flex items-center gap-1.5 truncate">
                            <Maximize2 className="w-3.5 h-3.5 text-brand-slate-light shrink-0" />
                            <span className="truncate">{project.sqft || "N/A SQFT"}</span>
                          </div>
                        </div>

                        {/* 5. Project Images (Show 6 preview + remaining count) */}
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-[11px] text-brand-slate-light font-semibold uppercase tracking-wider">
                            <span className="flex items-center gap-1.5">
                              <Images className="w-3.5 h-3.5" />
                              Project Images
                            </span>
                            <span>{photoCount} Total</span>
                          </div>
                          {gallery.length > 0 && (
                            <div className="grid grid-cols-6 gap-1.5">
                              {gallery.slice(0, 6).map((img, i) => (
                                <div
                                  key={i}
                                  className="relative aspect-square rounded-lg overflow-hidden border border-white/15 bg-black"
                                >
                                  <Image
                                    src={img}
                                    alt={`Thumb ${i + 1}`}
                                    fill
                                    className="object-cover"
                                    unoptimized
                                  />
                                  {i === 5 && photoCount > 6 && (
                                    <div className="absolute inset-0 bg-black/75 flex items-center justify-center text-[10px] font-bold text-white">
                                      +{photoCount - 6}
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* 5b. Planning Images (2D Drawings & Floor Plans) */}
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-[11px] text-brand-slate-light font-semibold uppercase tracking-wider">
                            <span className="flex items-center gap-1.5">
                              <PencilRuler className="w-3.5 h-3.5" />
                              Planning Images
                            </span>
                            <span>{planning.length} Total</span>
                          </div>
                          {planning.length > 0 ? (
                            <div className="grid grid-cols-4 gap-1.5">
                              {planning.slice(0, 4).map((img, i) => (
                                <div
                                  key={`${img}-${i}`}
                                  className="relative aspect-[4/3] rounded-lg overflow-hidden border border-white/15 bg-white"
                                >
                                  <Image
                                    src={img}
                                    alt={`Plan ${i + 1}`}
                                    fill
                                    className="object-contain p-0.5"
                                    unoptimized
                                  />
                                  {i === 3 && planning.length > 4 && (
                                    <div className="absolute inset-0 bg-black/75 flex items-center justify-center text-[10px] font-bold text-white">
                                      +{planning.length - 4}
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>
                          ) : (
                            <p className="text-[10px] text-white/40">No 2D plans uploaded</p>
                          )}
                        </div>

                        {/* 6. Project Timeline */}
                        <div className="space-y-1.5">
                          <span className="text-[11px] text-brand-slate-light font-semibold uppercase tracking-wider flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5" />
                            Timeline
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {timelineFilled.map((t) => (
                              <span
                                key={t.label}
                                className={`text-[10px] px-2 py-0.5 rounded-full border ${
                                  t.val
                                    ? "bg-white/10 border-brand-slate-medium/40 text-white"
                                    : "bg-white/5 border-white/10 text-white/40"
                                }`}
                              >
                                {t.label}
                                {t.val ? `: ${t.val}` : ""}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* 7. Team Worked on This Project */}
                        <div className="text-xs text-white/80 flex items-start gap-1.5">
                          <Users className="w-3.5 h-3.5 text-brand-slate-light shrink-0 mt-0.5" />
                          <span className="line-clamp-1">
                            {project.teamMembers && project.teamMembers.length > 0
                              ? project.teamMembers.join(", ")
                              : "Studio Design & Execution Team"}
                          </span>
                        </div>

                        {/* 8. Project Description */}
                        <p className="text-xs text-white/70 line-clamp-2 leading-relaxed font-light border-t border-white/10 pt-2.5">
                          {project.description}
                        </p>
                      </div>
                    </div>

                    {/* Action Bar */}
                    <div className="p-4 bg-black/80 border-t border-white/10 flex items-center justify-between gap-2">
                      <Link
                        href={`/projects/${project.id}`}
                        target="_blank"
                        className="bg-white/5 border border-white/15 text-white hover:bg-white/15 font-medium text-xs py-2.5 px-3.5 rounded-full transition-all flex items-center gap-1.5"
                      >
                        <ExternalLink className="w-3.5 h-3.5 text-brand-slate-light" />
                        Page
                      </Link>

                      <Button
                        onClick={() => handleOpenEditModal(project)}
                        className="flex-1 bg-brand-slate border border-white/15 text-white hover:bg-brand-slate font-medium text-xs py-2.5 h-auto rounded-full transition-all flex items-center justify-center gap-2"
                      >
                        <Edit3 className="w-3.5 h-3.5 text-brand-slate-light" />
                        Edit & Photos
                      </Button>

                      <Button
                        onClick={() => handleDelete(project.id, project.title)}
                        className="bg-white/5 border border-white/10 text-white/60 hover:text-red-400 hover:border-red-500/40 font-medium text-xs py-2.5 px-3.5 h-auto rounded-full transition-all"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </div>
                )
              })}
            </div>

            {filteredProjects.length === 0 && (
              <div className="text-center py-24 bg-black/30 rounded-3xl border border-white/10 space-y-4 max-w-xl mx-auto">
                <FolderPlus className="w-12 h-12 text-brand-slate-light mx-auto opacity-70" />
                <h3 className="font-serif text-2xl font-light text-white">No Projects Found</h3>
                <p className="text-sm font-light text-white/60 max-w-md mx-auto">
                  Your portfolio is currently empty. Click below to add a new interior project with photos on Vercel Blob!
                </p>
                <Button
                  onClick={handleOpenCreateModal}
                  className="bg-brand-slate hover:bg-brand-slate text-white font-semibold text-sm px-8 py-3 rounded-full transition-all shadow-lg mt-2"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Create New Project
                </Button>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: VERCEL BLOB ASSETS */}
        {activeTab === "blob" && (
          <div className="space-y-10">
            {/* Blob Upload Box */}
            <div className="bg-black/50 border border-white/10 rounded-3xl p-8 space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-white/10">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-slate-medium/15 text-brand-slate-light text-xs font-semibold uppercase tracking-wider mb-2">
                    Global Blob CDN + Neon Postgres Sync
                  </div>
                  <h2 className="font-serif text-3xl font-light text-white">Cloud Media Library</h2>
                  <p className="text-white/60 text-sm font-light mt-1">
                    Upload images to Global Blob Storage with instant indexing in Neon PostgreSQL. Delivered globally via CDN.
                  </p>
                </div>

                <Button
                  onClick={fetchBlobs}
                  disabled={isLoadingBlobs}
                  className="bg-white/5 border border-white/15 text-white hover:bg-white/10 font-medium text-xs px-5 py-3 rounded-full transition-all"
                >
                  <RefreshCw className={`w-3.5 h-3.5 mr-2 text-brand-slate-light ${isLoadingBlobs ? "animate-spin" : ""}`} />
                  Refresh Assets
                </Button>
              </div>

              {/* Drag and Drop Zone */}
              <div className="bg-white/5 border border-dashed border-white/20 hover:border-brand-slate-medium rounded-2xl p-10 text-center transition-all">
                <input
                  type="file"
                  ref={fileInputRef}
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    if (file) handleBlobSingleFileUpload(file)
                  }}
                />

                <div className="max-w-md mx-auto space-y-4">
                  <div className="w-14 h-14 rounded-full bg-brand-slate border border-brand-slate-medium/40 text-brand-slate-light flex items-center justify-center mx-auto shadow-lg">
                    <CloudUpload className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl font-light text-white">Upload Asset to Vercel Blob</h3>
                    <p className="text-white/50 text-xs mt-1">
                      Supports JPG, PNG, WEBP images & files up to 50MB
                    </p>
                  </div>

                  {uploadProgress && (
                    <div className="flex items-center justify-center gap-2 text-white font-medium text-xs py-2">
                      <Loader2 className="w-4 h-4 animate-spin text-brand-slate-light" />
                      <span>{uploadProgress}</span>
                    </div>
                  )}

                  <Button
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isUploadingBlob}
                    className="bg-brand-slate hover:bg-brand-slate text-white font-semibold text-sm px-8 py-3.5 rounded-full shadow-lg transition-all"
                  >
                    {isUploadingBlob ? "Uploading..." : "Select File"}
                  </Button>
                </div>
              </div>
            </div>

            {/* Blob File Cards */}
            <div>
              <h3 className="font-serif text-2xl font-light text-white mb-6">
                Uploaded Blob Assets ({blobs.length})
              </h3>

              {isLoadingBlobs ? (
                <div className="py-20 text-center text-white/50 font-light flex items-center justify-center gap-3">
                  <Loader2 className="w-5 h-5 animate-spin text-brand-slate-light" />
                  <span>Loading cloud assets...</span>
                </div>
              ) : blobs.length === 0 ? (
                <div className="p-12 text-center bg-black/30 rounded-3xl border border-white/10 text-white/50 font-light text-sm">
                  No files stored yet. Use the upload box above to add images.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {blobs.map((blob) => {
                    const isImage = /\.(jpg|jpeg|png|webp|avif|gif|svg)(\?.*)?$/i.test(blob.pathname) || /\.(jpg|jpeg|png|webp|avif|gif|svg)(\?.*)?$/i.test(blob.url)
                    return (
                      <div
                        key={blob.url}
                        className="bg-black/50 border border-white/10 hover:border-brand-slate-medium/60 rounded-2xl p-5 flex flex-col justify-between space-y-4 transition-all shadow-lg"
                      >
                        <div className="space-y-3">
                          {isImage ? (
                            <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-black border border-white/10">
                              <Image
                                src={blob.url}
                                alt={blob.pathname}
                                fill
                                className="object-cover"
                                unoptimized
                              />
                            </div>
                          ) : (
                            <div className="aspect-video w-full rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                              <FileText className="w-10 h-10 text-white/40" />
                            </div>
                          )}

                          <div>
                            <p className="text-sm font-medium text-white truncate" title={blob.pathname}>
                              {blob.pathname}
                            </p>
                            <p className="text-xs text-white/40 mt-1">
                              Size: {formatFileSize(blob.size)} • {new Date(blob.uploadedAt).toLocaleDateString()}
                            </p>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="pt-3 border-t border-white/10 flex items-center gap-2">
                          <Button
                            onClick={() => handleCopyUrl(blob.url)}
                            className="flex-1 bg-white/10 text-white hover:bg-white/20 font-medium text-xs py-2 rounded-full transition-all flex items-center justify-center gap-1.5"
                          >
                            {copiedUrl === blob.url ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-brand-slate-light" />
                                Copied!
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5 text-brand-slate-light" />
                                Copy URL
                              </>
                            )}
                          </Button>

                          <a
                            href={blob.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-full bg-white/5 text-white hover:bg-white/15 border border-white/10"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>

                          <Button
                            onClick={() => handleDeleteBlob(blob.url, blob.pathname)}
                            className="p-2 rounded-full bg-white/5 text-white/60 hover:text-red-400 hover:border-red-500/40 border border-white/10"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: HERO IMAGES */}
        {activeTab === "hero" && (
          <div className="space-y-10">

            {/* Info banner */}
            <div className="p-5 rounded-2xl bg-brand-slate/60 border border-brand-slate-medium/30 flex items-start gap-4">
              <LayoutDashboard className="w-5 h-5 text-brand-slate-light mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-white mb-1">Home Page Hero Section</p>
                <p className="text-xs text-white/60 leading-relaxed">
                  Visible images added here are displayed full-bleed in the public Home Page Hero Section. Upload new images, update/replace existing ones, toggle visibility, or remove them — changes reflect automatically on the public Home Page.
                </p>
              </div>
            </div>

            {/* Upload new hero image */}
            <div className="bg-black/50 border border-white/10 rounded-3xl p-8 space-y-6">
              <h2 className="font-serif text-2xl font-light text-white">Add Hero Image</h2>

              {/* Upload from device */}
              <div className="bg-white/5 border border-dashed border-white/20 hover:border-brand-slate-medium rounded-2xl p-8 text-center transition-all">
                <input
                  type="file"
                  ref={heroFileInputRef}
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0]
                    if (f) handleHeroFileUpload(f)
                    e.target.value = ""
                  }}
                />
                <div className="max-w-sm mx-auto space-y-4">
                  <div className="w-14 h-14 rounded-full bg-brand-slate border border-brand-slate-medium/40 flex items-center justify-center mx-auto">
                    <CloudUpload className="w-7 h-7 text-brand-slate-light" />
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">Upload from your device</p>
                    <p className="text-white/40 text-xs mt-1">JPG, PNG, WEBP — uploaded to Vercel Blob then added to Hero Section</p>
                  </div>
                  <input
                    type="text"
                    value={heroUploadTitle}
                    onChange={(e) => setHeroUploadTitle(e.target.value)}
                    placeholder="Optional label / caption"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-brand-slate-medium"
                  />
                  <Button
                    onClick={() => heroFileInputRef.current?.click()}
                    disabled={isUploadingHero}
                    className="bg-brand-slate hover:bg-brand-slate text-white font-semibold text-sm px-8 py-3 rounded-full shadow-lg transition-all"
                  >
                    {isUploadingHero ? (
                      <><Loader2 className="w-4 h-4 animate-spin mr-2" />Uploading…</>
                    ) : (
                      "Select Image"
                    )}
                  </Button>
                </div>
              </div>

              {/* OR paste URL */}
              <div className="space-y-3">
                <p className="text-xs uppercase tracking-widest text-brand-slate-light font-semibold">Or add by URL</p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    value={heroManualUrl}
                    onChange={(e) => setHeroManualUrl(e.target.value)}
                    placeholder="Paste image URL (from Blob library or any public URL)…"
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-brand-slate-medium"
                  />
                  <input
                    type="text"
                    value={heroManualTitle}
                    onChange={(e) => setHeroManualTitle(e.target.value)}
                    placeholder="Caption (optional)"
                    className="w-full sm:w-48 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-brand-slate-medium"
                  />
                  <Button
                    onClick={handleAddHeroByUrl}
                    disabled={!heroManualUrl.trim()}
                    className="bg-brand-slate border border-brand-slate-medium/40 text-brand-slate-light hover:bg-brand-slate font-semibold text-sm px-6 py-3 rounded-xl transition-all shrink-0"
                  >
                    <Plus className="w-4 h-4 mr-1.5" /> Add
                  </Button>
                </div>
              </div>
            </div>

            {/* Current hero images grid */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-serif text-2xl font-light text-white">
                  Current Hero Images ({heroImages.length})
                </h3>
                <Button
                  onClick={fetchHeroImages}
                  disabled={isLoadingHero}
                  className="bg-white/5 border border-white/10 text-white hover:bg-white/10 font-medium text-xs px-4 py-2.5 rounded-full transition-all flex items-center gap-2"
                >
                  <RefreshCw className={`w-3.5 h-3.5 text-brand-slate-light ${isLoadingHero ? "animate-spin" : ""}`} />
                  Refresh
                </Button>
              </div>

              {isLoadingHero ? (
                <div className="py-20 text-center text-white/50 flex items-center justify-center gap-3">
                  <Loader2 className="w-5 h-5 animate-spin text-brand-slate-light" />
                  Loading hero images…
                </div>
              ) : heroImages.length === 0 ? (
                <div className="py-20 text-center bg-black/30 rounded-3xl border border-white/10 space-y-3">
                  <ImageIcon className="w-12 h-12 text-brand-slate-light/50 mx-auto" />
                  <p className="text-white/50 text-sm">No hero images yet. Add images above to populate the Hero Section.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {heroImages.map((img, index) => (
                    <div
                      key={img.id}
                      className={`relative group bg-black/50 border rounded-2xl overflow-hidden transition-all shadow-lg ${
                        img.active ? "border-white/10 hover:border-brand-slate-medium/60" : "border-white/5 opacity-50"
                      }`}
                    >
                      {/* Image preview */}
                      <div className="relative aspect-video w-full overflow-hidden bg-black/60">
                        <Image
                          src={img.url}
                          alt={img.title || `Hero image ${index + 1}`}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          unoptimized
                        />
                        {/* Order badge */}
                        <div className="absolute top-2 left-2 bg-black/70 text-white/80 text-[10px] font-semibold px-2.5 py-0.5 rounded-full border border-white/10">
                          Hero #{index + 1}
                        </div>
                        {!img.active && (
                          <div className="absolute inset-0 flex items-center justify-center bg-black/60">
                            <span className="text-xs text-white/60 font-medium">Hidden</span>
                          </div>
                        )}
                      </div>

                      {/* Info + actions */}
                      <div className="p-4 space-y-3">
                        {img.title && (
                          <p className="text-xs text-white/70 truncate">{img.title}</p>
                        )}
                        <div className="flex items-center gap-2">
                          {/* Toggle visibility */}
                          <button
                            onClick={() => handleToggleHeroActive(img)}
                            title={img.active ? "Hide from hero" : "Show in hero"}
                            className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-full text-xs font-medium transition-all border ${
                              img.active
                                ? "bg-brand-slate border-brand-slate-medium/30 text-brand-slate-light hover:bg-brand-slate"
                                : "bg-white/5 border-white/10 text-white/50 hover:text-white"
                            }`}
                          >
                            {img.active ? (
                              <><Eye className="w-3.5 h-3.5" /> Visible</>
                            ) : (
                              <><EyeOff className="w-3.5 h-3.5" /> Hidden</>
                            )}
                          </button>
                          {/* Edit / Change */}
                          <button
                            onClick={() => handleOpenEditHero(img)}
                            className="p-2 rounded-full bg-white/5 border border-white/10 text-white/70 hover:text-brand-slate-light hover:border-brand-slate-medium/50 transition-all"
                            title="Change or update image"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          {/* Delete */}
                          <button
                            onClick={() => handleDeleteHeroImage(img.id)}
                            className="p-2 rounded-full bg-white/5 border border-white/10 text-white/50 hover:text-red-400 hover:border-red-500/40 transition-all"
                            title="Remove from Hero Section"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: WHAT WE OFFER / SERVICES */}
        {activeTab === "services" && (
          <div className="space-y-10">
            {/* Hidden direct file input */}
            <input
              type="file"
              ref={serviceDirectFileInputRef}
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0]
                if (f && serviceDirectTargetId) {
                  handleDirectServiceImageUpload(serviceDirectTargetId, f)
                }
                e.target.value = ""
              }}
            />

            {/* Info banner */}
            <div className="p-5 rounded-2xl bg-brand-slate/60 border border-brand-slate-medium/30 flex flex-col sm:flex-row items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <Briefcase className="w-5 h-5 text-brand-slate-light mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-white mb-1">What We Offer Section Management</p>
                  <p className="text-xs text-white/60 leading-relaxed">
                    Manage service cards displayed in the public editorial section. Each card supports a custom uploaded photo (or fallback luxury gradient), title, subtitle, description, and link. Changes apply instantly to the public site.
                  </p>
                </div>
              </div>
              <Button
                onClick={() => setIsNewServiceModalOpen(true)}
                className="bg-brand-slate hover:bg-brand-slate text-white font-semibold text-xs px-5 py-2.5 rounded-full shadow-lg shrink-0 flex items-center gap-2"
              >
                <Plus className="w-4 h-4" /> Add Service Card
              </Button>
            </div>

            {/* Service Cards Grid */}
            <div className="bg-black/50 border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div>
                  <h2 className="font-serif text-2xl font-light text-white">Active Service Cards</h2>
                  <p className="text-xs text-white/50 mt-1">Order and photos directly control the accordion cards on the Home Page</p>
                </div>
                <Button
                  onClick={fetchServiceCards}
                  disabled={isLoadingServices}
                  className="bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 text-xs px-4 py-2 rounded-xl flex items-center gap-2"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isLoadingServices ? "animate-spin text-brand-slate-light" : ""}`} />
                  Refresh
                </Button>
              </div>

              {isLoadingServices && serviceCards.length === 0 ? (
                <div className="py-20 text-center">
                  <Loader2 className="w-8 h-8 animate-spin text-brand-slate-light mx-auto mb-3" />
                  <p className="text-sm text-white/50">Loading services...</p>
                </div>
              ) : serviceCards.length === 0 ? (
                <div className="py-16 text-center bg-white/5 rounded-2xl border border-dashed border-white/10">
                  <Briefcase className="w-10 h-10 text-white/30 mx-auto mb-3" />
                  <p className="text-sm text-white/60">No service cards found.</p>
                  <Button
                    onClick={() => setIsNewServiceModalOpen(true)}
                    className="mt-4 bg-brand-slate text-white text-xs px-5 py-2 rounded-full"
                  >
                    Create First Service Card
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {serviceCards.map((card, idx) => (
                    <div
                      key={card.id}
                      className={`relative rounded-2xl border overflow-hidden transition-all flex flex-col justify-between ${
                        card.active
                          ? "bg-black/40 border-white/15 hover:border-brand-slate-medium/50"
                          : "bg-black/20 border-white/5 opacity-60"
                      }`}
                    >
                      {/* Image Preview / Placeholder */}
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/60 group">
                        {card.imageUrl ? (
                          <Image
                            src={card.imageUrl}
                            alt={card.title}
                            fill
                            unoptimized
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        ) : (
                          <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-brand-slate to-black">
                            <ImageIcon className="w-8 h-8 text-brand-slate-light/60 mb-2" />
                            <p className="text-xs font-semibold text-white/80">Default Luxury Gradient</p>
                            <p className="text-[10px] text-white/40 mt-1">No custom photo uploaded</p>
                          </div>
                        )}

                        {/* Top badges */}
                        <div className="absolute top-3 inset-x-3 flex items-center justify-between z-10">
                          <span className="px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md text-[10px] font-bold text-brand-slate-light border border-white/10">
                            #{idx + 1}
                          </span>
                          <span
                            className={`px-2.5 py-1 rounded-full text-[10px] font-medium backdrop-blur-md border ${
                              card.active
                                ? "bg-brand-slate/90 text-brand-slate-light border-brand-slate-medium/40"
                                : "bg-black/70 text-white/50 border-white/10"
                            }`}
                          >
                            {card.active ? "Active on Home" : "Hidden"}
                          </span>
                        </div>

                        {/* Quick hover upload overlay */}
                        <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-4 z-20">
                          <Button
                            type="button"
                            onClick={() => {
                              setServiceDirectTargetId(card.id)
                              serviceDirectFileInputRef.current?.click()
                            }}
                            disabled={uploadingCardId === card.id}
                            className="bg-brand-slate hover:bg-brand-slate text-white text-xs px-4 py-2 rounded-full shadow-lg flex items-center gap-1.5"
                          >
                            {uploadingCardId === card.id ? (
                              <><Loader2 className="w-3.5 h-3.5 animate-spin" /> Uploading...</>
                            ) : (
                              <><CloudUpload className="w-3.5 h-3.5" /> {card.imageUrl ? "Replace Photo" : "Upload Photo"}</>
                            )}
                          </Button>
                        </div>
                      </div>

                      {/* Card Content */}
                      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                        <div>
                          {card.subtitle && (
                            <span className="text-[10px] uppercase font-bold tracking-widest text-brand-slate-light block mb-1">
                              {card.subtitle}
                            </span>
                          )}
                          <h3 className="font-serif text-lg font-medium text-white">{card.title}</h3>
                          <p className="text-xs text-white/60 line-clamp-3 mt-2 leading-relaxed">
                            {card.description}
                          </p>
                          <div className="mt-3 flex items-center gap-1.5 text-[11px] text-brand-slate-light/80">
                            <ArrowRight className="w-3 h-3" />
                            <span className="font-mono">{card.href}</span>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                          {/* Toggle visibility */}
                          <button
                            type="button"
                            onClick={() => handleToggleServiceActive(card)}
                            className={`text-xs px-3 py-1.5 rounded-full border transition-all flex items-center gap-1.5 ${
                              card.active
                                ? "bg-brand-slate border-brand-slate-medium/30 text-brand-slate-light hover:bg-brand-slate"
                                : "bg-white/5 border-white/10 text-white/50 hover:text-white"
                            }`}
                          >
                            {card.active ? (
                              <><Eye className="w-3.5 h-3.5" /> Visible</>
                            ) : (
                              <><EyeOff className="w-3.5 h-3.5" /> Hidden</>
                            )}
                          </button>

                          <div className="flex items-center gap-1.5">
                            {/* Edit */}
                            <button
                              type="button"
                              onClick={() => handleOpenEditServiceModal(card)}
                              className="p-2 rounded-full bg-white/5 border border-white/10 text-white/70 hover:text-brand-slate-light hover:border-brand-slate-medium/50 transition-all"
                              title="Edit card details or photo"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            {/* Delete */}
                            <button
                              type="button"
                              onClick={() => handleDeleteServiceCard(card.id, card.title)}
                              className="p-2 rounded-full bg-white/5 border border-white/10 text-white/50 hover:text-red-400 hover:border-red-500/40 transition-all"
                              title="Delete service card"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

      </div>
      </div>
      )}

      {/* CREATE / EDIT PROJECT MODAL WITH MULTI-PHOTO BLOB UPLOAD */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6">
          <div
            className="fixed inset-0 bg-black/85 backdrop-blur-md"
            onClick={() => setIsModalOpen(false)}
          />

          <div className="relative w-full max-w-3xl lg:max-w-4xl max-h-[90vh] flex flex-col bg-brand-slate border border-brand-slate-medium/40 text-white rounded-2xl sm:rounded-3xl shadow-2xl z-10 overflow-hidden">
            <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8 sm:py-5 border-b border-white/10 shrink-0">
              <div>
                <span className="text-[11px] sm:text-xs uppercase tracking-widest text-brand-slate-light font-semibold block mb-1">
                  Interior Concepts Portfolio Editor
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-light text-white">
                  {editingProject ? `Edit Project #${editingProject.id}` : "Create New Project"}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/10 border border-white/15 text-white hover:bg-white/20 flex items-center justify-center font-bold transition-all shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="flex-1 overflow-y-auto px-5 py-5 sm:px-8 sm:py-6 space-y-6">
              {/* 1. BANNER OF THE PROJECT */}
              <div className="space-y-3 p-5 bg-black/40 border border-white/10 rounded-2xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <label className="block text-sm font-semibold text-white uppercase tracking-wider">
                      1. Banner of the Project
                    </label>
                    <p className="text-xs text-white/60 font-light mt-0.5">
                      Hero banner displayed at the top of the project page (falls back to cover photo if empty).
                    </p>
                  </div>
                  <input
                    type="file"
                    ref={bannerFileInputRef}
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      if (e.target.files?.[0]) {
                        handleBannerFileUpload(e.target.files[0])
                      }
                    }}
                  />
                  <Button
                    type="button"
                    onClick={() => bannerFileInputRef.current?.click()}
                    disabled={isBannerUploading}
                    className="bg-brand-slate border border-white/15 hover:bg-brand-slate/80 text-white font-medium text-xs px-4 py-2.5 rounded-full shrink-0 flex items-center gap-2"
                  >
                    {isBannerUploading ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        Uploading Banner...
                      </>
                    ) : (
                      <>
                        <CloudUpload className="w-3.5 h-3.5" />
                        Upload Banner
                      </>
                    )}
                  </Button>
                </div>

                <input
                  type="text"
                  value={formData.bannerImage}
                  onChange={(e) => setFormData({ ...formData, bannerImage: e.target.value })}
                  placeholder="Or paste Banner Image URL..."
                  className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-slate-medium placeholder-white/30"
                />

                {(formData.bannerImage || formData.image) && (
                  <div className="relative aspect-[21/9] w-full rounded-xl overflow-hidden border border-white/15 bg-black">
                    <Image
                      src={formData.bannerImage || formData.image}
                      alt="Banner preview"
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                )}
              </div>

              {/* 2. PROJECT NAME & CLIENT NAME */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-white/80 uppercase tracking-wider mb-2">
                    2. Project Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g. Luxury Minimalist Penthouse"
                    className="w-full bg-white/5 border border-white/15 rounded-2xl px-5 py-3.5 text-sm font-medium text-white focus:outline-none focus:border-brand-slate-medium placeholder-white/30 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-white/80 uppercase tracking-wider mb-2">
                    Client Name
                  </label>
                  <input
                    type="text"
                    value={formData.clientName}
                    onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                    placeholder="e.g. Mr. Tariq Rahman"
                    className="w-full bg-white/5 border border-white/15 rounded-2xl px-5 py-3.5 text-sm font-medium text-white focus:outline-none focus:border-brand-slate-medium placeholder-white/30 transition-colors"
                  />
                </div>
              </div>

              {/* 3. PROJECT LOCATION & 4. PROJECT SQFT (+ Category & Year) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-white/80 uppercase tracking-wider mb-2">
                    3. Project Location *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="e.g. Gulshan-1, Dhaka, Bangladesh"
                    className="w-full bg-white/5 border border-white/15 rounded-2xl px-5 py-3.5 text-sm font-medium text-white focus:outline-none focus:border-brand-slate-medium placeholder-white/30 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-white/80 uppercase tracking-wider mb-2">
                    4. Project SQFT
                  </label>
                  <input
                    type="text"
                    value={formData.sqft}
                    onChange={(e) => setFormData({ ...formData, sqft: e.target.value })}
                    placeholder="e.g. 2,850 SQFT"
                    className="w-full bg-white/5 border border-white/15 rounded-2xl px-5 py-3.5 text-sm font-medium text-white focus:outline-none focus:border-brand-slate-medium placeholder-white/30 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-white/80 uppercase tracking-wider mb-2">
                    Category *
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-brand-slate border border-white/15 rounded-2xl px-5 py-3.5 text-sm font-medium text-white focus:outline-none focus:border-brand-slate-medium transition-colors"
                  >
                    <option value="residential">Residential</option>
                    <option value="commercial">Commercial</option>
                    <option value="renovation">Renovation</option>
                    <option value="furniture">Furniture</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-white/80 uppercase tracking-wider mb-2">
                    Completion Year
                  </label>
                  <input
                    type="text"
                    value={formData.completionYear}
                    onChange={(e) => setFormData({ ...formData, completionYear: e.target.value })}
                    placeholder="e.g. 2025"
                    className="w-full bg-white/5 border border-white/15 rounded-2xl px-5 py-3.5 text-sm font-medium text-white focus:outline-none focus:border-brand-slate-medium placeholder-white/30 transition-colors"
                  />
                </div>
              </div>

              {/* 5. PROJECT IMAGES (MULTIPLE PHOTOS & VERCEL BLOB UPLOADER) */}
              <div className="space-y-4 p-6 bg-black/40 border border-white/10 rounded-2xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-white uppercase tracking-wider">
                      5. Project Images (Vercel Blob Storage)
                    </label>
                    <p className="text-xs text-white/60 font-light mt-0.5">
                      First 6 images show immediately on the project page; remaining images appear under &quot;Show More&quot;.
                    </p>
                  </div>

                  <input
                    type="file"
                    ref={modalMultipleFileInputRef}
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={(e) => {
                      if (e.target.files && e.target.files.length > 0) {
                        handleBlobMultipleFilesUpload(e.target.files)
                      }
                    }}
                  />

                  <Button
                    type="button"
                    onClick={() => modalMultipleFileInputRef.current?.click()}
                    disabled={isModalUploading}
                    className="bg-brand-slate hover:bg-brand-slate text-white font-medium text-xs px-5 py-3 rounded-full shrink-0 transition-all shadow-md flex items-center gap-2"
                  >
                    {isModalUploading ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        Uploading to Blob...
                      </>
                    ) : (
                      <>
                        <CloudUpload className="w-3.5 h-3.5" />
                        Upload Multiple Photos
                      </>
                    )}
                  </Button>
                </div>

                {uploadProgress && (
                  <div className="p-3 bg-brand-slate rounded-xl border border-white/10 text-xs text-white/80 flex items-center gap-2">
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-brand-slate-light" />
                    <span>{uploadProgress}</span>
                  </div>
                )}

                {/* Manual URL input */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-1">
                  <input
                    type="text"
                    value={manualPhotoUrl}
                    onChange={(e) => setManualPhotoUrl(e.target.value)}
                    placeholder="Or paste photo URL manually..."
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-brand-slate-medium"
                  />
                  <Button
                    type="button"
                    onClick={handleAddManualPhoto}
                    className="bg-white/10 text-white hover:bg-white/20 font-medium text-xs px-4 py-2.5 rounded-xl transition-all"
                  >
                    Add URL
                  </Button>
                </div>

                {/* Attached Gallery Photos */}
                <div className="pt-2">
                  <span className="text-xs uppercase tracking-wider text-brand-slate-light font-semibold block mb-3">
                    Attached Project Photos ({formData.galleryImages.length})
                  </span>

                  {formData.galleryImages.length === 0 ? (
                    <div className="p-6 text-center border border-dashed border-white/15 rounded-xl text-white/40 text-xs font-light">
                      No photos attached. Click &quot;Upload Multiple Photos&quot; above to select images.
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3">
                      {formData.galleryImages.map((imgUrl, index) => {
                        const isMain = formData.image === imgUrl
                        return (
                          <div
                            key={index}
                            className={`relative aspect-square rounded-xl overflow-hidden border bg-black group transition-all ${
                              isMain ? "border-brand-slate-medium ring-2 ring-brand-slate-medium/50" : "border-white/10 hover:border-white/30"
                            }`}
                          >
                            <Image src={imgUrl} alt={`Photo ${index + 1}`} fill className="object-cover" unoptimized />
                            
                            {isMain && (
                              <div className="absolute top-1.5 left-1.5 bg-brand-slate text-white text-[10px] font-semibold px-2 py-0.5 rounded-full shadow">
                                Cover
                              </div>
                            )}

                            <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center gap-1.5 p-1.5 transition-opacity">
                              {!isMain && (
                                <button
                                  type="button"
                                  onClick={() => handleSetCoverPhoto(imgUrl)}
                                  className="w-full bg-brand-slate text-white font-medium text-[10px] py-1 rounded-full hover:bg-brand-slate transition-all flex items-center justify-center gap-1"
                                >
                                  <Star className="w-3 h-3 fill-white" />
                                  Make Cover
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => handleRemovePhoto(imgUrl)}
                                className="w-full bg-red-600/90 text-white font-medium text-[10px] py-1 rounded-full hover:bg-red-600 transition-all flex items-center justify-center gap-1"
                              >
                                <Trash2 className="w-3 h-3" />
                                Remove
                              </button>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>
              </div>

              {/* 6. PLANNING IMAGES (2D DRAWINGS & FLOOR PLANS) */}
              <div className="space-y-4 p-6 bg-black/40 border border-white/10 rounded-2xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-white uppercase tracking-wider">
                      6. Planning Images (2D Drawings &amp; Floor Plans)
                    </label>
                    <p className="text-xs text-white/60 font-light mt-0.5">
                      Upload 2D house drawings / floor plans. They appear in the &quot;Planning Images&quot; section on the project page.
                    </p>
                  </div>

                  <input
                    type="file"
                    ref={planningFileInputRef}
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={(e) => {
                      if (e.target.files && e.target.files.length > 0) {
                        handlePlanningFilesUpload(e.target.files)
                      }
                      e.target.value = ""
                    }}
                  />

                  <Button
                    type="button"
                    onClick={() => planningFileInputRef.current?.click()}
                    disabled={isPlanningUploading}
                    className="bg-brand-slate hover:bg-brand-slate text-white font-medium text-xs px-5 py-3 rounded-full shrink-0 transition-all shadow-md flex items-center gap-2"
                  >
                    {isPlanningUploading ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        Uploading Plans...
                      </>
                    ) : (
                      <>
                        <CloudUpload className="w-3.5 h-3.5" />
                        Upload Planning Images
                      </>
                    )}
                  </Button>
                </div>

                {/* Manual URL input */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-1">
                  <input
                    type="text"
                    value={manualPlanningUrl}
                    onChange={(e) => setManualPlanningUrl(e.target.value)}
                    placeholder="Or paste 2D drawing / plan image URL manually..."
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-brand-slate-medium"
                  />
                  <Button
                    type="button"
                    onClick={handleAddManualPlanningImage}
                    className="bg-white/10 text-white hover:bg-white/20 font-medium text-xs px-4 py-2.5 rounded-xl transition-all"
                  >
                    Add URL
                  </Button>
                </div>

                {/* Attached Planning Images */}
                <div className="pt-2">
                  <span className="text-xs uppercase tracking-wider text-brand-slate-light font-semibold block mb-3">
                    Attached Planning Images ({formData.planningImages.length})
                  </span>

                  {formData.planningImages.length === 0 ? (
                    <div className="p-6 text-center border border-dashed border-white/15 rounded-xl text-white/40 text-xs font-light">
                      No planning images attached. Upload 2D floor plans or drawings above.
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                      {formData.planningImages.map((imgUrl, index) => (
                        <div
                          key={`${imgUrl}-${index}`}
                          className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/10 bg-white group"
                        >
                          <Image
                            src={imgUrl}
                            alt={`Planning image ${index + 1}`}
                            fill
                            className="object-contain p-1.5"
                            unoptimized
                          />
                          <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center gap-1.5 p-1.5 transition-opacity">
                            <a
                              href={imgUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-full bg-white/15 text-white font-medium text-[10px] py-1 rounded-full hover:bg-white/25 transition-all flex items-center justify-center gap-1"
                            >
                              <ExternalLink className="w-3 h-3" />
                              View
                            </a>
                            <button
                              type="button"
                              onClick={() => handleRemovePlanningImage(imgUrl)}
                              className="w-full bg-red-600/90 text-white font-medium text-[10px] py-1 rounded-full hover:bg-red-600 transition-all flex items-center justify-center gap-1"
                            >
                              <Trash2 className="w-3 h-3" />
                              Remove
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* 7. PROJECT TIMELINE */}
              <div className="space-y-4 p-6 bg-black/40 border border-white/10 rounded-2xl">
                <div>
                  <label className="block text-sm font-semibold text-white uppercase tracking-wider">
                    7. Project Timeline
                  </label>
                  <p className="text-xs text-white/60 font-light mt-0.5">
                    Agreement — Start — 60 Percent Work — End — Handover Ceremony
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[11px] font-semibold text-white/70 uppercase tracking-wider mb-1.5">
                      Agreement
                    </label>
                    <input
                      type="text"
                      value={formData.timelineAgreement}
                      onChange={(e) => setFormData({ ...formData, timelineAgreement: e.target.value })}
                      placeholder="e.g. Jan 10, 2025"
                      className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-slate-medium placeholder-white/30"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-white/70 uppercase tracking-wider mb-1.5">
                      Start
                    </label>
                    <input
                      type="text"
                      value={formData.timelineStart}
                      onChange={(e) => setFormData({ ...formData, timelineStart: e.target.value })}
                      placeholder="e.g. Jan 20, 2025"
                      className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-slate-medium placeholder-white/30"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-white/70 uppercase tracking-wider mb-1.5">
                      60 Percent Work
                    </label>
                    <input
                      type="text"
                      value={formData.timelineSixtyPercent}
                      onChange={(e) => setFormData({ ...formData, timelineSixtyPercent: e.target.value })}
                      placeholder="e.g. Mar 15, 2025"
                      className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-slate-medium placeholder-white/30"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-white/70 uppercase tracking-wider mb-1.5">
                      End
                    </label>
                    <input
                      type="text"
                      value={formData.timelineEnd}
                      onChange={(e) => setFormData({ ...formData, timelineEnd: e.target.value })}
                      placeholder="e.g. May 05, 2025"
                      className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-slate-medium placeholder-white/30"
                    />
                  </div>
                  <div className="sm:col-span-2 lg:col-span-2">
                    <label className="block text-[11px] font-semibold text-white/70 uppercase tracking-wider mb-1.5">
                      Handover Ceremony
                    </label>
                    <input
                      type="text"
                      value={formData.timelineHandover}
                      onChange={(e) => setFormData({ ...formData, timelineHandover: e.target.value })}
                      placeholder="e.g. May 12, 2025"
                      className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-slate-medium placeholder-white/30"
                    />
                  </div>
                </div>
              </div>

              {/* 8. TEAM WORKED ON THIS PROJECT */}
              <div>
                <label className="block text-xs font-semibold text-white/80 uppercase tracking-wider mb-2">
                  8. Team Worked on This Project (Comma separated)
                </label>
                <input
                  type="text"
                  value={formData.teamMembersStr}
                  onChange={(e) => setFormData({ ...formData, teamMembersStr: e.target.value })}
                  placeholder="e.g. Ar. Rafiq (Lead Architect), Nadia (Interior Designer), Karim (Site Engineer)"
                  className="w-full bg-white/5 border border-white/15 rounded-2xl px-5 py-3.5 text-sm font-medium text-white focus:outline-none focus:border-brand-slate-medium placeholder-white/30 transition-colors"
                />
              </div>

              {/* 9. PROJECT DESCRIPTION */}
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-white/80 uppercase tracking-wider mb-2">
                    9. Project Description — Short Summary *
                  </label>
                  <textarea
                    required
                    rows={2}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Brief summary displayed on portfolio grid card..."
                    className="w-full bg-white/5 border border-white/15 rounded-2xl px-5 py-3.5 text-sm font-medium text-white focus:outline-none focus:border-brand-slate-medium placeholder-white/30 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-white/80 uppercase tracking-wider mb-2">
                    Full Project Description
                  </label>
                  <textarea
                    rows={4}
                    value={formData.fullDescription}
                    onChange={(e) => setFormData({ ...formData, fullDescription: e.target.value })}
                    placeholder="Detailed project narrative shown on the dedicated project page..."
                    className="w-full bg-white/5 border border-white/15 rounded-2xl px-5 py-3.5 text-sm font-medium text-white focus:outline-none focus:border-brand-slate-medium placeholder-white/30 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-white/80 uppercase tracking-wider mb-2">
                    Scope of Work (Comma separated)
                  </label>
                  <input
                    type="text"
                    value={formData.scopeOfWorkStr}
                    onChange={(e) => setFormData({ ...formData, scopeOfWorkStr: e.target.value })}
                    placeholder="e.g. Space Planning, Marble Wall Crafting, Lighting Architecture"
                    className="w-full bg-white/5 border border-white/15 rounded-2xl px-5 py-3.5 text-sm font-medium text-white focus:outline-none focus:border-brand-slate-medium placeholder-white/30 transition-colors"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <input
                  type="checkbox"
                  id="featured"
                  checked={formData.featured}
                  onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                  className="w-4 h-4 accent-[var(--brand-slate-medium)] rounded cursor-pointer"
                />
                <label htmlFor="featured" className="text-sm font-medium text-white cursor-pointer">
                  Mark as Featured Project
                </label>
              </div>

              <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-3 pt-6 border-t border-white/10">
                <Button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="bg-white/5 border border-white/15 text-white/70 hover:text-white font-medium text-sm px-6 py-3.5 rounded-full transition-all"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="bg-brand-slate hover:bg-brand-slate text-white font-semibold text-sm px-8 py-3.5 rounded-full shadow-lg transition-all"
                >
                  {editingProject ? "Save Changes" : "Create Project"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT / CHANGE HERO IMAGE MODAL */}
      {editingHero && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
          <div
            className="fixed inset-0 bg-black/85 backdrop-blur-md"
            onClick={() => setEditingHero(null)}
          />

          <div className="relative w-full max-w-xl max-h-[90vh] flex flex-col bg-brand-slate border border-brand-slate-medium/40 text-white rounded-2xl sm:rounded-3xl shadow-2xl z-10 overflow-hidden">
            <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-7 sm:py-5 border-b border-white/10 shrink-0">
              <div>
                <span className="text-xs uppercase tracking-widest text-brand-slate-light font-semibold block mb-1">
                  Hero Image Editor
                </span>
                <h2 className="font-serif text-xl sm:text-2xl font-light text-white">
                  Change or Update Hero Image
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setEditingHero(null)}
                className="w-9 h-9 rounded-full bg-white/10 border border-white/15 text-white hover:bg-white/20 flex items-center justify-center transition-all shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveHeroEdit} className="flex-1 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6 space-y-5">
              {editHeroUrl && (
                <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black border border-white/10">
                  <Image
                    src={editHeroUrl}
                    alt={editHeroTitle || "Hero preview"}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-white/80 uppercase tracking-wider mb-2">
                  Replace With New Upload
                </label>
                <input
                  type="file"
                  ref={heroReplaceFileInputRef}
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0]
                    if (f) handleReplaceHeroFile(f)
                    e.target.value = ""
                  }}
                />
                <Button
                  type="button"
                  onClick={() => heroReplaceFileInputRef.current?.click()}
                  disabled={isUpdatingHero}
                  className="w-full bg-white/5 border border-dashed border-white/25 hover:border-brand-slate-medium text-white text-xs py-3 rounded-xl flex items-center justify-center gap-2"
                >
                  {isUpdatingHero ? (
                    <><Loader2 className="w-4 h-4 animate-spin text-brand-slate-light" /> Uploading replacement...</>
                  ) : (
                    <><CloudUpload className="w-4 h-4 text-brand-slate-light" /> Upload Replacement Image</>
                  )}
                </Button>
              </div>

              <div>
                <label className="block text-xs font-semibold text-white/80 uppercase tracking-wider mb-2">
                  Image URL *
                </label>
                <input
                  type="text"
                  required
                  value={editHeroUrl}
                  onChange={(e) => setEditHeroUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-brand-slate-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-white/80 uppercase tracking-wider mb-2">
                  Caption / Label
                </label>
                <input
                  type="text"
                  value={editHeroTitle}
                  onChange={(e) => setEditHeroTitle(e.target.value)}
                  placeholder="Optional caption"
                  className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-brand-slate-medium"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
                <Button
                  type="button"
                  onClick={() => setEditingHero(null)}
                  className="bg-white/5 border border-white/15 text-white/70 hover:text-white text-sm px-5 py-2.5 rounded-full"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={isUpdatingHero || !editHeroUrl.trim()}
                  className="bg-brand-slate hover:bg-brand-slate text-white font-semibold text-sm px-7 py-2.5 rounded-full shadow-lg"
                >
                  Save Changes
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT SERVICE CARD MODAL */}
      {editingServiceCard && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
          <div
            className="fixed inset-0 bg-black/85 backdrop-blur-md"
            onClick={() => setEditingServiceCard(null)}
          />
          <div className="relative w-full max-w-lg max-h-[90vh] flex flex-col bg-brand-slate border border-brand-slate-medium/40 text-white rounded-2xl sm:rounded-3xl shadow-2xl z-10 overflow-hidden">
            <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-7 sm:py-5 border-b border-white/10 shrink-0">
              <div>
                <span className="text-xs uppercase tracking-widest text-brand-slate-light font-semibold block mb-0.5">
                  Service Card #{editingServiceCard.id}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-light text-white">Edit Service</h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingServiceCard(null)}
                className="w-9 h-9 rounded-full bg-white/10 text-white hover:bg-white/20 flex items-center justify-center transition-all shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveServiceEdit} className="flex-1 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6 space-y-4">
              {/* Photo preview and replace */}
              <div>
                <label className="block text-xs font-semibold text-white/80 uppercase tracking-wider mb-2">
                  Service Photo
                </label>
                <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-black/60 border border-white/10 mb-3">
                  {editServiceImageUrl ? (
                    <Image
                      src={editServiceImageUrl}
                      alt="Service preview"
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-brand-slate to-black">
                      <ImageIcon className="w-8 h-8 text-brand-slate-light/60 mb-2" />
                      <p className="text-xs font-semibold text-white/80">Using Default Luxury Gradient</p>
                    </div>
                  )}
                </div>

                <input
                  type="file"
                  ref={serviceCardReplaceFileInputRef}
                  accept="image/*"
                  className="hidden"
                  onChange={async (e) => {
                    const f = e.target.files?.[0]
                    if (f && editingServiceCard) {
                      setIsUpdatingService(true)
                      try {
                        const form = new FormData()
                        form.append("file", f)
                        form.append("category", "services")
                        form.append("title", `service-${editingServiceCard.id}-${f.name}`)
                        const res = await fetch("/api/upload", { method: "POST", body: form })
                        if (!res.ok) throw new Error("Upload failed")
                        const { url } = await res.json()
                        setEditServiceImageUrl(url)
                        setSuccessMsg(`Uploaded "${f.name}". Click Save to apply.`)
                        await fetchBlobs()
                      } catch (err: any) {
                        setErrorMsg(err.message || "Upload failed.")
                      } finally {
                        setIsUpdatingService(false)
                        setTimeout(() => setSuccessMsg(""), 4000)
                        setTimeout(() => setErrorMsg(""), 4000)
                      }
                    }
                    e.target.value = ""
                  }}
                />

                <div className="flex gap-2">
                  <Button
                    type="button"
                    onClick={() => serviceCardReplaceFileInputRef.current?.click()}
                    disabled={isUpdatingService}
                    className="flex-1 bg-white/5 border border-dashed border-white/25 hover:border-brand-slate-medium text-white text-xs py-2.5 rounded-xl flex items-center justify-center gap-2"
                  >
                    {isUpdatingService ? (
                      <><Loader2 className="w-3.5 h-3.5 animate-spin text-brand-slate-light" /> Uploading...</>
                    ) : (
                      <><CloudUpload className="w-3.5 h-3.5 text-brand-slate-light" /> Upload New Photo</>
                    )}
                  </Button>
                  {editServiceImageUrl && (
                    <Button
                      type="button"
                      onClick={() => setEditServiceImageUrl("")}
                      className="bg-white/5 border border-white/10 text-white/60 hover:text-red-400 text-xs px-3 rounded-xl"
                      title="Clear photo (use gradient)"
                    >
                      Clear
                    </Button>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-white/80 uppercase tracking-wider mb-1">
                  Image URL (or upload above)
                </label>
                <input
                  type="text"
                  value={editServiceImageUrl}
                  onChange={(e) => setEditServiceImageUrl(e.target.value)}
                  placeholder="https://... (or leave empty for luxury gradient)"
                  className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-brand-slate-medium"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-white/80 uppercase tracking-wider mb-1">
                    Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={editServiceTitle}
                    onChange={(e) => setEditServiceTitle(e.target.value)}
                    placeholder="e.g. Residential Interior"
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-slate-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-white/80 uppercase tracking-wider mb-1">
                    Subtitle
                  </label>
                  <input
                    type="text"
                    value={editServiceSubtitle}
                    onChange={(e) => setEditServiceSubtitle(e.target.value)}
                    placeholder="e.g. Homes & Villas"
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-slate-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-white/80 uppercase tracking-wider mb-1">
                  Link Target (href) *
                </label>
                <input
                  type="text"
                  required
                  value={editServiceHref}
                  onChange={(e) => setEditServiceHref(e.target.value)}
                  placeholder="/services/residential or /contact"
                  className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white font-mono focus:outline-none focus:border-brand-slate-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-white/80 uppercase tracking-wider mb-1">
                  Description *
                </label>
                <textarea
                  required
                  rows={3}
                  value={editServiceDesc}
                  onChange={(e) => setEditServiceDesc(e.target.value)}
                  placeholder="Describe this service..."
                  className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-slate-medium leading-relaxed"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-white/10">
                <Button
                  type="button"
                  onClick={() => setEditingServiceCard(null)}
                  className="bg-white/5 border border-white/15 text-white/70 hover:text-white text-xs px-5 py-2.5 rounded-full"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={isUpdatingService || !editServiceTitle.trim() || !editServiceDesc.trim()}
                  className="bg-brand-slate hover:bg-brand-slate text-white font-semibold text-xs px-6 py-2.5 rounded-full shadow-lg"
                >
                  {isUpdatingService ? "Saving..." : "Save Changes"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CREATE NEW SERVICE CARD MODAL */}
      {isNewServiceModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
          <div
            className="fixed inset-0 bg-black/85 backdrop-blur-md"
            onClick={() => setIsNewServiceModalOpen(false)}
          />
          <div className="relative w-full max-w-lg max-h-[90vh] flex flex-col bg-brand-slate border border-brand-slate-medium/40 text-white rounded-2xl sm:rounded-3xl shadow-2xl z-10 overflow-hidden">
            <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-7 sm:py-5 border-b border-white/10 shrink-0">
              <div>
                <span className="text-xs uppercase tracking-widest text-brand-slate-light font-semibold block mb-0.5">
                  Editorial Services
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-light text-white">Add New Service</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsNewServiceModalOpen(false)}
                className="w-9 h-9 rounded-full bg-white/10 text-white hover:bg-white/20 flex items-center justify-center transition-all shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateServiceCard} className="flex-1 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-white/80 uppercase tracking-wider mb-1">
                    Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={newServiceTitle}
                    onChange={(e) => setNewServiceTitle(e.target.value)}
                    placeholder="e.g. Furniture Design"
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-slate-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-white/80 uppercase tracking-wider mb-1">
                    Subtitle
                  </label>
                  <input
                    type="text"
                    value={newServiceSubtitle}
                    onChange={(e) => setNewServiceSubtitle(e.target.value)}
                    placeholder="e.g. Custom Fabrication"
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-slate-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-white/80 uppercase tracking-wider mb-1">
                  Link Target (href) *
                </label>
                <input
                  type="text"
                  required
                  value={newServiceHref}
                  onChange={(e) => setNewServiceHref(e.target.value)}
                  placeholder="/services/residential or /contact"
                  className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white font-mono focus:outline-none focus:border-brand-slate-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-white/80 uppercase tracking-wider mb-1">
                  Image URL (optional)
                </label>
                <input
                  type="text"
                  value={newServiceImageUrl}
                  onChange={(e) => setNewServiceImageUrl(e.target.value)}
                  placeholder="Paste URL or upload later from the card list"
                  className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-brand-slate-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-white/80 uppercase tracking-wider mb-1">
                  Description *
                </label>
                <textarea
                  required
                  rows={3}
                  value={newServiceDesc}
                  onChange={(e) => setNewServiceDesc(e.target.value)}
                  placeholder="Describe this service..."
                  className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-slate-medium leading-relaxed"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-white/10">
                <Button
                  type="button"
                  onClick={() => setIsNewServiceModalOpen(false)}
                  className="bg-white/5 border border-white/15 text-white/70 hover:text-white text-xs px-5 py-2.5 rounded-full"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={isCreatingService || !newServiceTitle.trim() || !newServiceDesc.trim()}
                  className="bg-brand-slate hover:bg-brand-slate text-white font-semibold text-xs px-6 py-2.5 rounded-full shadow-lg"
                >
                  {isCreatingService ? "Creating..." : "Create Service"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

    </main>
  )
}
