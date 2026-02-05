// Blessed+ Request Dialog Component - Custom Implementation
"use client"

import { useState } from "react"
import { Film, Tv, Send, Loader2, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/hooks/use-toast"

interface RequestDialogProps {
  isOpen: boolean
  onClose: () => void
  prefilledTitle?: string
  prefilledId?: number
}

type MediaCategory = "movie" | "tv"

export function RequestDialog({ isOpen, onClose, prefilledTitle = "", prefilledId }: RequestDialogProps) {
  const [titleInput, setTitleInput] = useState(prefilledTitle)
  const [categoryChoice, setCategoryChoice] = useState<MediaCategory>("movie")
  const [notesInput, setNotesInput] = useState("")
  const [searchResults, setSearchResults] = useState<any[]>([])
  const [selectedMedia, setSelectedMedia] = useState<any>(null)
  const [isSearching, setIsSearching] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [searchPerformed, setSearchPerformed] = useState(false)

  const performSearch = async () => {
    if (!titleInput.trim()) {
      toast({
        title: "Search Required",
        description: "Please enter a title to search",
        variant: "destructive",
      })
      return
    }

    setIsSearching(true)
    setSearchPerformed(true)
    
    try {
      const response = await fetch(`/api/jellyseerr-proxy/search?term=${encodeURIComponent(titleInput)}`)
      
      if (!response.ok) {
        throw new Error("Search failed")
      }

      const data = await response.json()
      const filtered = data.results?.filter((item: any) => {
        const itemType = item.mediaType || (item.name ? "tv" : "movie")
        return itemType === categoryChoice
      }) || []
      
      setSearchResults(filtered)
      
      if (filtered.length === 0) {
        toast({
          title: "No Results",
          description: `No ${categoryChoice === "movie" ? "movies" : "TV shows"} found for "${titleInput}"`,
        })
      }
    } catch (error) {
      toast({
        title: "Search Error",
        description: "Unable to search. Please check your Jellyseerr configuration.",
        variant: "destructive",
      })
    } finally {
      setIsSearching(false)
    }
  }

  const submitRequest = async () => {
    if (!selectedMedia) {
      toast({
        title: "Selection Required",
        description: "Please select a title from search results",
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch("/api/jellyseerr-proxy/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mediaId: selectedMedia.id,
          mediaType: categoryChoice,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Submission failed")
      }

      toast({
        title: "Request Submitted!",
        description: `Your request for "${selectedMedia.title || selectedMedia.name}" has been submitted.`,
      })

      // Reset form
      setTitleInput("")
      setNotesInput("")
      setSearchResults([])
      setSelectedMedia(null)
      setSearchPerformed(false)
      onClose()
    } catch (error) {
      toast({
        title: "Submission Error",
        description: error instanceof Error ? error.message : "Unable to submit request",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const resetDialog = () => {
    setTitleInput(prefilledTitle)
    setNotesInput("")
    setSearchResults([])
    setSelectedMedia(null)
    setSearchPerformed(false)
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={resetDialog}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Request Content</DialogTitle>
          <DialogDescription>
            Search for and request movies or TV shows to be added to your server
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Category Selection */}
          <div className="space-y-2">
            <Label>Content Type</Label>
            <div className="flex gap-2">
              <Button
                type="button"
                variant={categoryChoice === "movie" ? "default" : "outline"}
                onClick={() => {
                  setCategoryChoice("movie")
                  setSearchResults([])
                  setSelectedMedia(null)
                  setSearchPerformed(false)
                }}
                className="flex-1"
              >
                <Film className="mr-2 h-4 w-4" />
                Movie
              </Button>
              <Button
                type="button"
                variant={categoryChoice === "tv" ? "default" : "outline"}
                onClick={() => {
                  setCategoryChoice("tv")
                  setSearchResults([])
                  setSelectedMedia(null)
                  setSearchPerformed(false)
                }}
                className="flex-1"
              >
                <Tv className="mr-2 h-4 w-4" />
                TV Show
              </Button>
            </div>
          </div>

          {/* Search Input */}
          <div className="space-y-2">
            <Label htmlFor="title-search">Search Title</Label>
            <div className="flex gap-2">
              <Input
                id="title-search"
                value={titleInput}
                onChange={(e) => setTitleInput(e.target.value)}
                placeholder={`Search for a ${categoryChoice}...`}
                onKeyDown={(e) => e.key === "Enter" && performSearch()}
              />
              <Button onClick={performSearch} disabled={isSearching}>
                {isSearching ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  "Search"
                )}
              </Button>
            </div>
          </div>

          {/* Search Results */}
          {searchPerformed && (
            <div className="space-y-2">
              <Label>Search Results</Label>
              <div className="border rounded-lg max-h-60 overflow-y-auto">
                {searchResults.length === 0 ? (
                  <div className="p-4 text-center text-muted-foreground">
                    No results found
                  </div>
                ) : (
                  searchResults.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedMedia(item)}
                      className={`w-full p-3 text-left hover:bg-accent transition-colors ${
                        selectedMedia?.id === item.id ? "bg-accent" : ""
                      }`}
                    >
                      <div className="font-medium">{item.title || item.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {item.releaseDate?.split("-")[0] || item.firstAirDate?.split("-")[0] || "N/A"}
                      </div>
                    </button>
                  ))
                )}
              </div>
            </div>
          )}

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Notes (Optional)</Label>
            <Textarea
              id="notes"
              value={notesInput}
              onChange={(e) => setNotesInput(e.target.value)}
              placeholder="Add any additional notes..."
              rows={3}
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" onClick={resetDialog}>
              Cancel
            </Button>
            <Button onClick={submitRequest} disabled={!selectedMedia || isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Send className="mr-2 h-4 w-4" />
                  Submit Request
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
