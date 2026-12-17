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
import SponsorCategoryCard from "../../components/SponsorCategoryCard";
import type { Category } from "../../types/category";
import AddCategoryModal from "./AddCategoryModal";
import DeleteCategoryModal from "./DeleteCategoryModal";
import EditCategoryModal from "./EditCategoryModal";
import { useGetAllCategoriesQuery } from "../../services/category";

const ITEMS_PER_PAGE = 5;
export function Categories() {
  const { data: categories } = useGetAllCategoriesQuery();
  const [search, setSearch] = useState("");
  const [toggleCategoryModal, setToggleCategoryModal] = useState(false);
  const [toggleEditCategoryModal, setToggleEditCategoryModal] = useState(false);
  const [toggleDeleteCategoryModal, setToggleDeleteCategoryModal] =
    useState(false);
  const [selectedCategory, setSelectedCategory] = useState<
    Category | undefined
  >();

  const [currentPage, setCurrentPage] = useState(1);
  const query = search.trim().toLowerCase();
  const filtered = categories?.filter((item) =>
    item?.name?.toLowerCase().includes(query),
  ) ?? [];
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedCategories = filtered?.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  );

  function handleSearch(value: string) {
    setSearch(value);
    setCurrentPage(1);
  }

  const handleOpenEdit = (category: Category) => {
    setToggleEditCategoryModal(!toggleEditCategoryModal);
    setSelectedCategory(category);
  };

  const handleOpenDelete = (category: Category) => {
    setToggleDeleteCategoryModal(!toggleDeleteCategoryModal);
    setSelectedCategory(category);
  };

  return (
    <AdminLayout
      search={search}
      searchLabel="Search categories"
      onSearchChange={handleSearch}
    >
      <Row>
        <Title>Sponsor Categories</Title>
        <AddButton onClick={() => setToggleCategoryModal(true)}>
          Add Sponsor Category
        </AddButton>
      </Row>
      {filtered?.length === 0 && (
        <Card>
          <EmptyState
            icon="categoriesCard"
            title={query ? "No matching categories" : "It’s empty here"}
            hint={
              query
                ? "Try a different search."
                : "Add your first sponsor category."
            }
            action={
              query
                ? { label: "Clear search", onClick: () => handleSearch("") }
                : {
                    label: "+ Add sponsor category",
                    onClick: () => setToggleCategoryModal(true),
                  }
            }
          />
        </Card>
      )}
      <Collection>
        {paginatedCategories?.map((category, index) => {
          return (
            <SponsorCategoryCard
              key={`Category_${index + 1}`}
              category={category}
              handleOpenEdit={() => handleOpenEdit(category)}
              handleOpenDelete={() => handleOpenDelete(category)}
            />
          );
        })}
      </Collection>
      {(filtered?.length ?? 0) > ITEMS_PER_PAGE && (
        <Pagination
          currentPage={currentPage}
          totalCount={filtered!.length}
          siblingCount={1}
          boundaryCount={1}
          pageSize={ITEMS_PER_PAGE}
          onPageChange={setCurrentPage}
        />
      )}
      {toggleCategoryModal && (
        <AddCategoryModal
          toggleModal={toggleCategoryModal}
          setToggleModal={setToggleCategoryModal}
        />
      )}
      {toggleEditCategoryModal && (
        <EditCategoryModal
          toggleModal={toggleEditCategoryModal}
          setToggleModal={setToggleEditCategoryModal}
          category={selectedCategory}
        />
      )}
      {toggleDeleteCategoryModal && (
        <DeleteCategoryModal
          toggleModal={toggleDeleteCategoryModal}
          setToggleModal={setToggleDeleteCategoryModal}
          category={selectedCategory}
        />
      )}
    </AdminLayout>
  );
}
