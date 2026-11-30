
import AllNews from "./Components/AllNews";
import MainNews from "./Components/MainNews";
import MostRead from "./Components/MostRead";

const Home = async () => {
  const res = await fetch("https://news-api-v2.vercel.app/api/news/sections");
  const data = await res.json();
  const sections = data.data;
  const latestNews = sections[0].articles;
  const mainNews = sections[0].articles[0];

  return (
    <div className="container mx-auto px-4">
      {/*
        Mobile/Tablet : single column (grid-cols-1)
        Desktop (lg)  : 3-col grid — main content takes 2, sidebar takes 1
      */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-4">
        {/* Main content */}
        <div className="lg:col-span-2">
          <MainNews mainNews={mainNews} latestNews={latestNews} />
          <AllNews sections={sections} />
        </div>

        {/* Sidebar — on mobile comes after main content */}
        <aside className="lg:col-span-1">
          <MostRead />
        </aside>
      </div>
    </div>
  );
};

export default Home;
