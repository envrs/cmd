"use client"

import { useSearchBox } from "react-instantsearch"
import { type Dispatch, type SetStateAction, useEffect, useState } from "react"
import { CancelIcon } from "../icons/cancel"
import { useRouter } from "next/navigation"

interface MobileSearchBoxProps {
  refine: Dispatch<SetStateAction<string>>
  onCloseCallback: () => void
}

function SearchBox({ refine, onCloseCallback }: MobileSearchBoxProps) {
  const [searchBarState, setSearchBarState] = useState("")
  useEffect(() => {
    const searchBar = document.querySelector("#algolia_search") as HTMLInputElement
    if (searchBar != null) {
      searchBar.focus()
    }
  }, [])

  const router = useRouter()
  useEffect(() => {
    refine("") // When the route changes - reset the search state
    setSearchBarState("")
  }, [router, refine])

  return (
    <div className="dark:bg-gray-800 bg-gray-50 grow h-9 cursor-pointer rounded-sm items-center flex text-black dark:text-white">
      <label htmlFor="algolia_search">Search For Commands</label>
      <input
        id={"algolia_search"}
        type="search"
        placeholder={"Search commands"}
        value={searchBarState}
        onChange={(e) => {
          refine(e.currentTarget.value)
          setSearchBarState(e.currentTarget.value)
        }}
        className="grow h-9 cursor-pointer text-sm focus:outline-none bg-inherit placeholder:opacity-50 text-black dark:text-white px-2"
      />
      <button
        className="h-9 flex items-center text-gray-600 dark:text-gray-400 pr-3 pl-1 bg-inherit"
        onClick={onCloseCallback}
        aria-label="Close Search"
      >
        <CancelIcon />
      </button>
    </div>
  )
}

function connectSearchBox(Component: any) {
  const SearchBox = (props: any) => {
    const data = useSearchBox(props)

    return <Component {...props} {...data} />
  }

  return SearchBox
}

export default connectSearchBox(SearchBox)
