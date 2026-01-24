import React, { useState, useEffect, useContext, useRef } from 'react';
import { Layout } from '../components/Layout';
import BetsLogSection from '../components/BetsLogSection';
import { AppContext } from './../AppContext';
import { callApi } from './../utils/Utils';
import HeroBanner from '../components/HeroBanner';
import GameCategories from '../components/GameCategories';
import ProvidersSection from '../components/ProvidersSection';
import TopSlots from '../components/TopSlots';
import TopLive from '../components/TopLive';
import { GameSection } from '../components/GameSection';
import { PATHS } from '../features/navigation/paths';


export const HomePage = ({ categories, address, resultTopGames }) => {
  const [ topCasino, setTopCasino ] = useState([]);
  const [ topLiveGames, setTopLiveGames ] = useState([]);
  const [ topCrash, setTopCrash ] = useState([]);
  const {contextData} = useContext(AppContext);
  const [isLoading, setIsLoading] = useState(true);
  const [betsData, setBetsData] = useState([])
  const calledRef = useRef(false);
  const [topGames, setTopGames] = useState([]);
  const [topLiveCasino, setTopLiveCasino] = useState([]);
  const [topCrashGames, setTopCrashGames] = useState([]);

  

  useEffect(() => {
    if(resultTopGames) {
      setTopGames(resultTopGames.top_slot);
      setTopLiveCasino(resultTopGames.top_livecasino);
      setTopCrashGames(resultTopGames.top_arcade);
    }
    handleMybet();
    localStorage.removeItem("redirectAfterLogin");
  }, [resultTopGames]);
 
  useEffect(() => {
    if (topGames && topGames.length > 0) {
      const games = topGames.map(game => {
        let imageDataSrc = game.image_url;
        if (game.image_local !== null) {
          imageDataSrc = contextData.cdnUrl + game.image_local;
        }
        return {
          id: game.id,
          title: game.name,
          players: game.plays,
          image: imageDataSrc,
        };
      });
      setTopCasino(games);
    }
  }, [topGames]);

  const handleMybet = (async () => {
    try {
      const winnerData = await getAllWinners();
      setBetsData(winnerData || []);
    }
    catch (err) {
      showErrorToast("¡Error del servidor!")
    }
  })

  const getAllWinners = () =>
    new Promise((resolve) => {
      callApi(contextData, "GET", '/get-prize-ranking', (result) => {
        if (result.status === 500 || result.status === 422) resolve({});
        else resolve(result.data);
      });
    });

  useEffect(() => {
    if (topLiveCasino && topLiveCasino.length > 0) {
      const games = topLiveCasino.map(game => {
        let imageDataSrc = game.image_url;
        if (game.image_local !== null) {
          imageDataSrc = contextData.cdnUrl + game.image_local;
        }
        return {
          id: game.id,
          title: game.name,
          players: game.plays,
          image: imageDataSrc,
        };
      });
      setTopLiveGames(games);
    }
  }, [topLiveCasino]);

  useEffect(() => {
    if (topCrashGames && topCrashGames.length > 0) {
      const games = topCrashGames.map(game => {
        let imageDataSrc = game.image_url;
        if (game.image_local !== null) {
          imageDataSrc = contextData.cdnUrl + game.image_local;
        }
        return {
          id: game.id,
          title: game.name,
          players: game.plays,
          image: imageDataSrc,
        };
      });
      setTopCrash(games);
    }
  }, [topCrashGames]);

  useEffect(() => {
    const hasAllData =
      topGames && topGames.length > 0 &&
      topLiveCasino && topLiveCasino.length > 0 &&
      topCrashGames && topCrashGames.length > 0;
  
    if (hasAllData) {
      setIsLoading(false);
    }
  }, [topGames, topLiveCasino, topCrashGames]);
  return (
    <Layout >
      <HeroBanner />

      <GameCategories />
      <div className="bg-[#1B1C25] pb-6 rounded-3xl">
        <ProvidersSection providers={categories} />
        {topGames.length > 0 && (
            <GameSection
              title="Juegos Principales"
              games={topCasino}
              link={PATHS.casino}
              // icon={<Star className="h-6 w-6 text-primary fill-primary" />}
            />
        )}

        {topLiveCasino.length > 0 && (
          <GameSection
            title="Mejor Casino en Vivo"
            games={topLiveGames}
            link={PATHS.liveCasino}
          />
        )}

        {topCrashGames.length > 0 && (
          <GameSection
            title="Mejores Juegos de Crash"
            games={topCrash}
            link={PATHS.crash}
          />
        )}
        <BetsLogSection betsData={betsData} />
      </div>
      
    
    </Layout>      
  );
};