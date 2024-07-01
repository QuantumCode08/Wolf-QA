import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { HelperComponent } from "../components/help";
import { DndProvider, useDrag, useDrop } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";

function shuffleArray<T>(array: T[]): T[] {
  const shuffledArray = [...array]; // Create a copy of the original array

  for (let i = shuffledArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledArray[i], shuffledArray[j]] = [shuffledArray[j], shuffledArray[i]];
  }

  return shuffledArray;
}

const shuffled = shuffleArray([
  { id: 0, name: "fuzzy_minder", dropped: false },
  { id: 1, name: "dog_minder", dropped: false },
  { id: 2, name: "minder_play", dropped: false },
  { id: 3, name: "slime_minder", dropped: false },
]);

export default function DnDRoute() {
  const [images, setImages] = useState<{ id: number; name: string; dropped: boolean }[]>(shuffled);
  const [order, setOrder] = useState<number[]>([]);
  const [randomProduct, setRandomProduct] = useState<number>(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://fakestoreapi.com/products");
        const data = await response.json();
        const numberOfProducts = data.length;
        const randomProduct = Math.floor(Math.random() * numberOfProducts) + 1;
        setRandomProduct(randomProduct);
      } catch (error) {
        console.log("oooopppsss", error);
      }
    };

    fetchData();
  }, []);

  const confirmOrder = () => order.join() === "0,2,3,1";

  const setImageAsDropped = (name: string) => {

    setImages((prevImages) =>
      prevImages.map((img) =>
        img.name === name ? { ...img, dropped: true } : img
      )
    );
    const image = images.find((i) => i.name === name);

    if (image) {
      setOrder((prevOrder) => [...prevOrder, image.id]);
    }
  };

  return (
    <>
      {HelperComponent(
        <>
          <p>
            In this page you should drag and drop the images in the order that
            says on the page.
          </p>
          <p>
            ⚠️Tricky part: the image order is random, every time you land on the
            page the order will be different 🔀
          </p>
          <p>
            When you finish dragging the images you'll either get a link to the
            next page or an error message (if the order is not correct).
          </p>
          <p>
            Check the README, there's an extra challenge there ☺️
          </p>
        </>, false)}
      <div className="mx-auto my-4 flex flex-col w-full md:w-10/12 rounded-lg bg-white px-8 pt-4 pb-10 shadow-lg">

        <div className="w-full text-center font-semibold">
          <h1 className="text-2xl mb-2">Mindera Recaptcha</h1>
          <h2>
            It seems you are a bot <span className="text-2xl">🤖</span> please drag and drop the images by order:
            <span className="text-[#31229D]"> Fuzzy, Gamer, Slime and Dog</span> to confirm you are a human.
          </h2>
          <DndProvider backend={HTML5Backend}>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {images.map(({ name, id, dropped }) => (
                <DraggableItem key={id} name={name} id={id} dropped={dropped} />
              ))}
              <DropArea toggleImage={setImageAsDropped} />
            </div>
          </DndProvider>
          {confirmOrder() && (
            <div className="mt-12">
              <Link
                to={`/product/${randomProduct}`}
                className="underline hover:text-yellow-600"
              >
                Next page
              </Link>
            </div>
          )}

          {!confirmOrder() && order.length === 4 && (
            <div className="mt-8 text-red-500">Order is not correct!</div>
          )}
        </div>
      </div>
    </>
  );
}

const ItemTypes = {
  BOX: "box",
};

function DropArea({ toggleImage }: { toggleImage: (name: string) => void }) {
  const [{ canDrop, isOver }, drop] = useDrop(() => ({
    accept: ItemTypes.BOX,
    drop: (item: DropResult) => {
      console.log(`You dropped ${item.name}`);
      toggleImage(item.name);
      return { name: "DropArea" };
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
      canDrop: monitor.canDrop(),
    }),
  }));

  const isActive = canDrop && isOver;
  let backgroundColor = "bg-transparent";
  if (isActive) {
    backgroundColor = "bg-teal-500";
  } else if (canDrop) {
    backgroundColor = "bg-indigo-500";
  }

  return (
    <div
      ref={drop}
      className={`h-52 w-56 ${backgroundColor} border border-black`}
      data-testid="drop-area"
    >
      <span
        className={`inline-flex h-full w-full ${isActive || canDrop ? "animate-ping" : ""
          } rounded-full ${backgroundColor} opacity-75`}
      ></span>
      {isActive ? "Release to drop" : "Drag an image here"}
    </div>
  );
}

export interface DraggableItemProps {
  name: string;
  id: number;
  dropped: boolean;
}

interface DropResult {
  name: string;
}

function DraggableItem({ name, id, dropped }: DraggableItemProps) {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: ItemTypes.BOX,
    item: { name },
    end: (item, monitor) => {
      const dropResult = monitor.getDropResult<DropResult>();
      if (item && dropResult) {
        console.log(`You dropped ${item.name} into ${dropResult.name}!`);
      }
    },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
      handlerId: monitor.getHandlerId(),
    }),
  }));

  const opacity = dropped
    ? "opacity-40"
    : isDragging
      ? "opacity-40"
      : "opacity-100";

  return (
    <div
      ref={dropped ? null : drag}
      className={`${opacity} cursor-move border border-dashed border-gray-500 bg-white px-4 py-2`}
      data-testid={`box-${name}`}
    >
      <img
        src={`${name}.png`}
        className={`h-48 w-48`}
        alt={name}
        draggable={false}
      />
    </div>
  );
}
