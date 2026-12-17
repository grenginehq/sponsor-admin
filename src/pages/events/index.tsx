import { EmptyState } from "../../components/EmptyState";
import { useState } from "react";
import { Pagination } from "../../components/Pagination";
import { AdminLayout } from "../../components/AdminLayout";
import {
  AddButton,
  Card,
  Collection,
  Row,
  Title,
} from "../../components/AdminLayout/styles";
import { SponsorCard } from "../../components/SponsorCard";
import AddEventModal from "./AddEventModal";
import ViewEventModal from "./ViewEventModal";
import type { Event } from "../../types/event";
import DeleteEventModal from "./DeleteEventModal";
import EditEventModal from "./EditEventModal";
import { useGetAllEventsQuery } from "../../services/event";
const ITEMS_PER_PAGE = 5;
export function Events() {
  const { data: events } = useGetAllEventsQuery();
  const [search, setSearch] = useState("");
  const [toggleEventModal, setToggleEventModal] = useState(false);
  const [toggleEditEventModal, setToggleEditEventModal] = useState(false);
  const [toggleDeleteEventModal, setToggleDeleteEventModal] = useState(false);
  const [toggleViewEventModal, setToggleViewEventModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<Event | undefined>();

  const [currentPage, setCurrentPage] = useState(1);
  const query = search.trim().toLowerCase();
  const filtered = events?.filter((item) =>
    [item?.name, item.category, item.date]
      .join(" ")
      .toLowerCase()
      .includes(query),
  ) ?? [];
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedEvents = filtered!.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  );

  function handleSearch(value: string) {
    setSearch(value);
    setCurrentPage(1);
  }

  const handleOpenEditEvent = () => {
    setToggleViewEventModal(false);
    setToggleEditEventModal(!toggleEditEventModal);
  };

  const handleOpenDeleteEvent = () => {
    setToggleViewEventModal(false);
    setToggleDeleteEventModal(!toggleDeleteEventModal);
  };

  const handleOpenViewEvent = (event: Event) => {
    setToggleViewEventModal(!toggleViewEventModal);
    setSelectedEvent(event);
  };

  return (
    <AdminLayout
      search={search}
      searchLabel="Search events"
      onSearchChange={handleSearch}
    >
      <Row>
        <Title>Sponsor Events</Title>
        <AddButton onClick={() => setToggleEventModal(true)}>
          Add Sponsor Event
        </AddButton>
      </Row>
      {filtered?.length === 0 && (
        <Card>
          <EmptyState
            icon="sponsorEventsCard"
            title={query ? "No matching events" : "It’s empty here"}
            hint={
              query
                ? "Try a different search."
                : "Add your first sponsor event."
            }
            action={
              query
                ? { label: "Clear search", onClick: () => handleSearch("") }
                : {
                    label: "+ Add sponsor event",
                    onClick: () => setToggleEventModal(true),
                  }
            }
          />
        </Card>
      )}
      <Collection>
        {paginatedEvents?.map((event, index) => {
          return (
            <SponsorCard
              handleOpenViewEvent={() => handleOpenViewEvent(event)}
              key={`event_${index + 1}`}
              event={event}
            />
          );
        })}
      </Collection>
      {(filtered?.length ?? 0) > ITEMS_PER_PAGE && (
        <Pagination
          currentPage={currentPage}
          totalCount={filtered?.length ?? 0}
          siblingCount={1}
          boundaryCount={1}
          pageSize={ITEMS_PER_PAGE}
          onPageChange={setCurrentPage}
        />
      )}
      {toggleEventModal && (
        <AddEventModal
          toggleModal={toggleEventModal}
          setToggleModal={setToggleEventModal}
        />
      )}
      {toggleDeleteEventModal && (
        <DeleteEventModal
          toggleModal={toggleDeleteEventModal}
          setToggleModal={setToggleDeleteEventModal}
          event={selectedEvent}
        />
      )}
      {toggleEditEventModal && (
        <EditEventModal
          toggleModal={toggleEditEventModal}
          setToggleModal={setToggleEditEventModal}
          event={selectedEvent}
        />
      )}
      {toggleViewEventModal && (
        <ViewEventModal
          event={selectedEvent}
          handleOpenEditEvent={handleOpenEditEvent}
          handleOpenDeleteEvent={handleOpenDeleteEvent}
          toggleModal={toggleViewEventModal}
          setToggleModal={setToggleViewEventModal}
        />
      )}
    </AdminLayout>
  );
}
