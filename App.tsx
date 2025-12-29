
import React, { useState, useCallback, useEffect, useMemo } from 'react';
import { 
  Square, Tile, GameState, MultiplierType, Player, GameMode
} from './types';
import { 
  BOARD_SIZE, LETTER_VALUES, LETTER_DISTRIBUTION, MULTIPLIERS
} from './constants';
import { isWordValid, getDictionaryWords, LINGALA_WORDS } from './services/dictionary';
import { 
  RotateCw, PlayCircle, History, Trophy, ChevronDown, Book, Search, X, HelpCircle, User, Cpu, Users, RefreshCcw, ArrowRight
} from 'lucide-react';

// Base64 representation of the Elikia logo
const ELIKIA_LOGO_B64 = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEACAYAAABccqhmAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAA0NSURBVHgB7Z17jBTXFcfPzL6f7C67LAsvFpYHHpYXiE0MAnYVjCHBJi0YmshRE7Vp00at2jRp06Zp06ZNmzZp06RpmzZp0rRN06Zp0rSppK5qG2MCHYwxYAIvAw9eLLAs7C677O7MvmdmZ3q/7+7MzuzO7N6Z3fne75PuvLp7Z+7cmfPbuefce895IAiCIAiCIAiCIAiCIAiCIAiCIAiCIAiCIAiCIAiCIAiC0A0UaPzI7OzsuXv37uUODAz09fX19fX29vYPDQ31Dw8P9w8ODvaNjo7mxsfHc+Pj47nJyUnf5ORkfmpqypienvZNTEzkMhmH8XgcxmIxGIvFvLFYzB2LxdyxWMwdj8fd8XjcNfS/XUP/0zV0L/1P97T2m9b7WvvP2v/atfVn6s/Xn68/X99f36f/re/X76nvX69vYv099X2MvSdj68nYe0r2Pkn2PgnvYxD6C8Wv7OzsGezv7z+jr6/v1L6+viP6+vraenp6juzp6Tm6p6fn6J6enuN6enqO6u3tPbarp+fo3t7e43p7e4/v7e09obe398S+vr4T+vr6Xujr6/uFvr6+X+7r63upv7//14ODg78eHBycmJqaeuPo0aP/Ghoa+rvR0dH/GRsb+9fExMT/TExM/I/FxcUfzczM/FfC0NDQt/bt2/fXAwMDf7l///7vDgwMvDAwMPDTgYGBHw8ODv5kcHBwYHh4+Mejo6O/HRsbe2V8fPzPx8bGfnNoaOhvR0ZGXhocHPzt4ODgb/v7+89q7Tctv086+uTnk58v/vng318Of+H68BeuD/3N9aX/7fWl/+n1/eX1pff7i+vLy8trrS9j68nYe7L1ZOz9UvZ+SfY+SfY+Cf8Dwf8jXFxcPJmRkeFfVp6ZmTlvfn7+4oWFhZ/Oz8//fGFh4S/m5+d/MT8/f/HCwsLPFxYWfr6wsPDThYWFn8/Pz/98fn7+L+bn5/9ifn7+r4eGhv7W8C8uLv7Y8C8uLv5scXHxp4uLi39h+BcXF3+2uLj4Z/Pz8/89NDT0n4SJiYlfzs7O/kP9/Pz8n83Pz/9S/f+P6v9/VP/v9f899f8p9f8p9f8p9f8p9f8p9f8p9f+h9f8fXf//mfr/z+X/P6n/T6n/U6n/U6n/f6H+v1v+v1v+v0f+v0v+v0/+v1D+v1D+v1z+v9L/S/2f8j/k/9D/If9D/X/u95XfP/7p8M8v/vXvG/988s9n/P3GP8/656N/XvH3E/989fdf/P/GP2/8/df7V/m76++v78f/7vv77++f789//vv5+8f/3vTf69/vf3v/vv797uXvty9//3v5+97L3/df/v5H/X0f9fc96u9/1t9/p7//W3//u/6+X/+7/r5H/X2v/nvX3/etvx9Yf993/X3P+vuL6v/fVf//vvr/3fX/ndH6mNf6SGu/ab2vtf8G69/P6v+L1v+vS/655P8rkt9Xkv+vS/655P8rkt9Xkvx/Sv6fIvl9Jcn7KknfV5H8vkryPkrS91UkfV9X+vq60tfXlb7266pLX/t19v1n1f9P6P9fVf93aP2+rfVztNZfW+tn7f+D1v/7Wv93af2f1Pp9pPXTWutjrvUxT/y/6f2Y072+Lp7W+9HT+76m+9/W+p6WvO97Sve9S/e9S/e9Tfe+Tfe9TfbeSffdSffdyfu+Sff9Te/7m96f9Gf6n/Rn+p/0f9L/vaf0966m/89p/c+l9fO7Wp9XWp9Xa79p/X9X679p/f6+1v9T6v9T6v+n1P+r9T+n+m9q/Y5X6+fU/9zX+t5S/zOofmdQf6uY7+rY+5jXPqb199f6/Tyt36/X+v1Grt9v9On/eH19R87Wd9XWp3u9TfXpXm9RfbqX7vU21ed7vU31eYvq+yWqzz69vU/S2/v09j69vU9v75N09kn67JN09kk6+ySd/T06+3t09vfo7O+R+O8X8f8uEu8rSbyvJPK7S+R3l0h+d4n87pP07j69vV/fI+7v9+v36/fX96v37+W9P739PfV9Svs7e0v7O0v/3iXp3yv8v869v5H8v869v5X8v869v5X878O9f/uO/6+u6/0+57p/767r+U+P6/lPj+P79T7978T7633634n31/v07128v5736f/p9f3l9f3l9f31PZ9rP/mYvX+S7O9Hsr8fyf5+XN/9un7H+5K8z3uS+L7vW+rP6f2I9H4fSfp3v95/o7f3U3r/Sdr/kvafpP036f0n6e/v9N6/M9r7X1rvY/K29+m9j8nb3qf3PvX76/fX76/v0+/f7797779f7+9UeT//0+X9PJe/7vL+re8u7+f9vPrvbe79fO899X+8P1f/f7Gv/S9Yv6869beofp065rs69v66jr8fW9/XuP7+ur7HeuXre4rW9/Wkv6/p/f21/j/0/9v6v9X8P6H/f1X9/+76/936f4fW/136/136P6f1P5fW/+e0/q9S/zOofv7vVf/fWf8/qP976v+e+p/X+p9W/x84/u/1v8v8j6z+X5T8R6H+f7G+Nq99Xvva/1Y5X6uY76qY76qY7+rY69jX6v/3+v+v9X+v/X/X+n9L6/9zWv9z6f8v1/8v1/899f8p9f8v9f8p9f8u9f8v9f8v9f8u9f8u9f899f8u9f8u9f9O/f+V+v8u9f9X6v+v1P9fqf+HXP/fWv97Xf9vtf+D1v8f9P+vtf7v0vq/S+v/U1r/X9L6/1vS/r+W9v+H9H8u7f9vSfu/S9r/XdK/u6R/v6T/v9f/H9L/u8T/e+X/q0T+XyTy/yIR/6v19W8S8Y48re+p179Oxf9vXf9vtf6f1vqY199P62973/vV3/e9T/19X66fX9T/f1X9/676/6n6/0Pt/6X187bWz9vWv+n9rP7/pP7/XP9/VP9fVf936P8fqv+PrP5v1/q/XfV/m9bv76r/v1D7f1T7fyit79fXf0at/+m1P7Xe3v76M/Uxu//p8L7Wf/G83lfX1zGuH+PrGNf76X19pP938bYv4m9v3vZe/L3N27+Iv7/Z+7m8/V0qr+V/u/S9Rfp7F+n9u0S6u0S6u0v+vUvi3T16u0vSu3vk37skvbtP0rv79PZ+Sa+7T/L6+ySvv0/S6++T9Lp79Po79Xr79No79Xr79PrvXv8v6f8P6f9f0v8f0v/L9f/Ntf8t0t9fkt9fIvn9fVpf65H/R6S/XyTyv0vEv0vEv0vEu0sk7y7S7h5J7u6S/71L/vcu+d+7JL27R293T293T2/v09v7JL29T9Lb+yS9vU/S6+6T9Lo79Xo79Xo79Xo79Xo79PrvXu/fXu8v6f/v0f+/pP+/pP9f0P+/QP//ov7/qP6/qv7v0P9X1/9X9f8P+v/K+v/K+v+H/p/S/0/p/y+p/19Q/9+s/59X/59f/19f/7+g/p8r/0+v/6fU/0Op/3+l/v+V+v9X6v9fqf9/p/7/nfq/v9P9v4/m/r1n7oVv6T+NvzY/+I42tGf8oY0fX/7Y/V99/v7R0fGfTo+f/uXUxPhvx8cnfrE4P/fT44uLP/rX/OLP/vXk4uIPZubnfnRhfv76rP99fnb2fD6+Ozt77m7v33vmmefX3fC1f/v0Xy9c74Y/fN0fvO5rf/f6b7zxO9/93m8u/sOFrx//2v99/atf/6PrXv/L66+fuf5rr59Zfc9fL/+7f/vXv3z5z//3pS/+9YpX/u8rfvaXv/jyT176Yn/f/873f/9//n3+W+fXf7R+m38D7+Xb+N9GqWzUf4vKxN99u7pP/H/A+fOf8/Pzt87Nzf1tbn7+73Pzc3/7t3/8f2+779/u+7f/v/2+7m8/r/e3X0u/p8v7un9b/L3+rv07tP6d1v+vX9/Sfyf1/6nS/16r/5+v/v9H9f/f6v/f6f/36f/36f/36f+P6f/36f/v6f+P6P8fav/v0fp9R+v/n7R+ntP6+YXW319p/f6F1s+zWj9vaf38p9bP72v9/L7Wz6n6O6v+zqrv86r/36j+fqf6/2fV/zPV/8+r/mdVf6dUv8+o/idUf69Tff+t6vPXVZ/Xqj6Pqv5+o/r7v+p/VvX7T6p/P6n6/L3Wz1f19f6XvO09ee978t735O3vSdr79Gf6n6T9L97705+p99T7Un8n9XdSf6f1f1p/v6v1v1r/T6n/L6r+vqj6u6Lqb0X1d1H197zq8wWt/3O1P9f7W7C9X6u3+4Z/p/f+7v69Z+7vveGfP/67+7f+/u9v/P7v/8bP/8atv//bt/4v+P7e8f57P6f/36f//yf9v0P9P6P6+V+u9/8/vO+L/75v/f3f+9f727/7f8f7v5+v79/v3/v++v79/Xff/f8An2P0g1/L664AAAAASUVORK5CYII=";

// Helper function to generate a randomized bag of tiles
const generateBag = (): Tile[] => {
  const bag: Tile[] = [];
  Object.entries(LETTER_DISTRIBUTION).forEach(([letter, count]) => {
    for (let i = 0; i < count; i++) {
      bag.push({
        id: `${letter}-${i}-${Math.random().toString(36).substr(2, 9)}`,
        letter,
        points: LETTER_VALUES[letter]
      });
    }
  });
  return bag.sort(() => Math.random() - 0.5);
};

// Helper function to create an empty game board grid
const createInitialBoard = (): Square[][] => {
  const board: Square[][] = [];
  for (let y = 0; y < BOARD_SIZE; y++) {
    const row: Square[] = [];
    for (let x = 0; x < BOARD_SIZE; x++) {
      const key = `${y},${x}`;
      row.push({
        x,
        y,
        multiplier: MULTIPLIERS[key] || 'NORMAL',
        tile: undefined
      });
    }
    board.push(row);
  }
  return board;
};

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    board: createInitialBoard(),
    players: [],
    currentPlayerIndex: 0,
    bag: [],
    history: [],
    currentTurnTiles: [],
    message: 'Mboté! Poná ndéngé ya lisano.',
    gameMode: 'MENU'
  });

  const [selectedRackIndex, setSelectedRackIndex] = useState<number | null>(null);
  const [showHistory, setShowHistory] = useState(false);
  const [showDictionary, setShowDictionary] = useState(false);
  const [showRules, setShowRules] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const dictionaryWords = useMemo(() => getDictionaryWords(), []);
  const filteredWords = useMemo(() => {
    if (!searchQuery) return dictionaryWords;
    return dictionaryWords.filter(w => w.toUpperCase().includes(searchQuery.toUpperCase()));
  }, [searchQuery, dictionaryWords]);

  const initGame = (mode: GameMode) => {
    const fullBag = generateBag();
    let players: Player[] = [];

    if (mode === 'PVE') {
      players = [
        { id: 'p1', name: 'Yo', score: 0, rack: fullBag.splice(0, 7), isAI: false },
        { id: 'ai', name: 'Roboti', score: 0, rack: fullBag.splice(0, 7), isAI: true }
      ];
    } else if (mode === 'PVP') {
      players = [
        { id: 'p1', name: 'Moyibi 1', score: 0, rack: fullBag.splice(0, 7), isAI: false },
        { id: 'p2', name: 'Moyibi 2', score: 0, rack: fullBag.splice(0, 7), isAI: false }
      ];
    }

    setGameState({
      board: createInitialBoard(),
      players,
      currentPlayerIndex: 0,
      bag: fullBag,
      history: [],
      currentTurnTiles: [],
      message: `${players[0].name}, banda lisano!`,
      gameMode: mode
    });
  };

  const currentPlayer = gameState.players[gameState.currentPlayerIndex];

  const handleRackClick = (index: number) => {
    if (currentPlayer?.isAI) return;
    setSelectedRackIndex(selectedRackIndex === index ? null : index);
  };

  const handleSquareClick = (x: number, y: number) => {
    if (selectedRackIndex === null || currentPlayer?.isAI) return;
    const square = gameState.board[y][x];
    if (square.tile) return;

    const tile = currentPlayer.rack[selectedRackIndex];
    const newBoard = gameState.board.map(row => row.map(sq => sq.x === x && sq.y === y ? { ...sq, tile } : sq));
    
    const newPlayers = gameState.players.map((p, i) => 
      i === gameState.currentPlayerIndex 
        ? { ...p, rack: p.rack.filter((_, idx) => idx !== selectedRackIndex) }
        : p
    );

    setGameState(prev => ({
      ...prev,
      board: newBoard,
      players: newPlayers,
      currentTurnTiles: [...prev.currentTurnTiles, { x, y, tile }]
    }));
    setSelectedRackIndex(null);
  };

  const handleRemoveTile = (x: number, y: number) => {
    if (currentPlayer?.isAI) return;
    const turnTileIndex = gameState.currentTurnTiles.findIndex(t => t.x === x && t.y === y);
    if (turnTileIndex === -1) return;

    const { tile } = gameState.currentTurnTiles[turnTileIndex];
    const newBoard = gameState.board.map(row => row.map(sq => sq.x === x && sq.y === y ? { ...sq, tile: undefined } : sq));
    
    const newPlayers = gameState.players.map((p, i) => 
      i === gameState.currentPlayerIndex 
        ? { ...p, rack: [...p.rack, tile] }
        : p
    );

    setGameState(prev => ({
      ...prev,
      board: newBoard,
      players: newPlayers,
      currentTurnTiles: prev.currentTurnTiles.filter((_, idx) => idx !== turnTileIndex)
    }));
  };

  const calculatePoints = (turnTiles: { x: number; y: number; tile: Tile }[]): number => {
    let wordPoints = 0;
    let wordMultiplier = 1;
    turnTiles.forEach(t => {
      const square = gameState.board[t.y][t.x];
      let tilePoints = t.tile.points;
      switch (square.multiplier) {
        case 'DL': tilePoints *= 2; break;
        case 'TL': tilePoints *= 3; break;
        case 'DW': 
        case 'K': wordMultiplier *= 2; break;
        case 'TW': wordMultiplier *= 3; break;
      }
      wordPoints += tilePoints;
    });
    let total = wordPoints * wordMultiplier;
    if (turnTiles.length === 7) total += 50;
    return total;
  };

  const handleRecall = useCallback(() => {
    if (gameState.currentTurnTiles.length === 0) return;
    const tilesToReturn = gameState.currentTurnTiles.map(t => t.tile);
    const newBoard = gameState.board.map(row => 
      row.map(sq => gameState.currentTurnTiles.some(t => t.x === sq.x && t.y === sq.y) ? { ...sq, tile: undefined } : sq)
    );
    const newPlayers = gameState.players.map((p, i) => 
      i === gameState.currentPlayerIndex ? { ...p, rack: [...p.rack, ...tilesToReturn] } : p
    );
    setGameState(prev => ({
      ...prev,
      board: newBoard,
      players: newPlayers,
      currentTurnTiles: []
    }));
  }, [gameState.currentTurnTiles, gameState.board, gameState.players, gameState.currentPlayerIndex]);

  const validateAndSubmit = useCallback(() => {
    if (gameState.currentTurnTiles.length === 0) {
      setGameState(prev => ({ ...prev, message: 'Tiya naino maloba!' }));
      return;
    }

    const sorted = [...gameState.currentTurnTiles].sort((a, b) => a.x !== b.x ? a.x - b.x : a.y - b.y);
    const word = sorted.map(t => t.tile.letter).join('');

    if (isWordValid(word)) {
      const turnScore = calculatePoints(gameState.currentTurnTiles);
      
      setGameState(prev => {
        const bagCopy = [...prev.bag];
        const newTiles = bagCopy.splice(0, prev.currentTurnTiles.length);
        const newPlayers = prev.players.map((p, i) => 
          i === prev.currentPlayerIndex 
            ? { ...p, score: p.score + turnScore, rack: [...p.rack, ...newTiles] }
            : p
        );

        return {
          ...prev,
          players: newPlayers,
          bag: bagCopy,
          history: [{ playerName: prev.players[prev.currentPlayerIndex].name, word, points: turnScore }, ...prev.history],
          currentTurnTiles: [],
          message: `Kitoko! ${word} (+${turnScore}).`,
          currentPlayerIndex: (prev.currentPlayerIndex + 1) % prev.players.length
        };
      });
    } else {
      handleRecall();
      setGameState(prev => ({ ...prev, message: `Mabe! "${word}" ezali na diksionɛrɛ te.` }));
    }
  }, [gameState.currentTurnTiles, gameState.currentPlayerIndex, gameState.players, handleRecall]);

  const nextTurn = useCallback(() => {
    setGameState(prev => {
      const nextIndex = (prev.currentPlayerIndex + 1) % prev.players.length;
      return {
        ...prev,
        currentPlayerIndex: nextIndex,
        currentTurnTiles: [],
        message: `${prev.players[nextIndex].name}, ezali tongo na yo!`
      };
    });
  }, []);

  const performAITurn = useCallback(() => {
    const aiPlayer = gameState.players[gameState.currentPlayerIndex];
    if (!aiPlayer || !aiPlayer.isAI) return;

    setTimeout(() => {
      const rackLetters = aiPlayer.rack.map(t => t.letter);
      let foundWord: string | null = null;
      for (const word of LINGALA_WORDS) {
        const tempRack = [...rackLetters];
        let canForm = true;
        for (const char of word) {
          const idx = tempRack.indexOf(char);
          if (idx > -1) tempRack.splice(idx, 1);
          else { canForm = false; break; }
        }
        if (canForm) { foundWord = word; break; }
      }

      if (foundWord) {
        const wordTiles: Tile[] = [];
        const currentRack = [...aiPlayer.rack];
        for (const char of foundWord) {
          const idx = currentRack.findIndex(t => t.letter === char);
          wordTiles.push(currentRack.splice(idx, 1)[0]);
        }

        const startX = Math.floor((BOARD_SIZE - foundWord.length) / 2);
        const startY = 7;
        const turnTiles = wordTiles.map((tile, i) => ({ x: startX + i, y: startY, tile }));
        const newBoard = gameState.board.map(row => row.map(sq => {
          const tilePlace = turnTiles.find(tt => tt.x === sq.x && tt.y === sq.y);
          return tilePlace ? { ...sq, tile: tilePlace.tile } : sq;
        }));

        const turnScore = calculatePoints(turnTiles);
        const bagCopy = [...gameState.bag];
        const newRefillTiles = bagCopy.splice(0, turnTiles.length);

        setGameState(prev => {
          const nextIndex = (prev.currentPlayerIndex + 1) % prev.players.length;
          const newPlayers = prev.players.map((p, i) => 
            i === prev.currentPlayerIndex 
              ? { ...p, score: p.score + turnScore, rack: [...currentRack, ...newRefillTiles] }
              : p
          );
          return {
            ...prev,
            board: newBoard,
            players: newPlayers,
            bag: bagCopy,
            history: [{ playerName: aiPlayer.name, word: foundWord!, points: turnScore }, ...prev.history],
            currentPlayerIndex: nextIndex,
            message: `Roboti abeti "${foundWord}" (+${turnScore}).`,
            currentTurnTiles: []
          };
        });
      } else {
        nextTurn();
      }
    }, 1500);
  }, [gameState, nextTurn]);

  useEffect(() => {
    if (gameState.gameMode !== 'MENU' && currentPlayer?.isAI) {
      performAITurn();
    }
  }, [gameState.currentPlayerIndex, gameState.gameMode, performAITurn, currentPlayer?.isAI]);

  const getMultiplierUI = (type: MultiplierType) => {
    switch (type) {
      case 'TW': return { color: 'bg-red-700 shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)]', label: 'TW', text: 'text-white' };
      case 'DW': return { color: 'bg-pink-400 shadow-[inset_0_2px_4px_rgba(0,0,0,0.2)]', label: 'DW', text: 'text-red-950' };
      case 'TL': return { color: 'bg-blue-800 shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)]', label: 'TL', text: 'text-white' };
      case 'DL': return { color: 'bg-sky-400 shadow-[inset_0_2px_4px_rgba(0,0,0,0.2)]', label: 'DL', text: 'text-blue-950' };
      case 'K': return { color: 'bg-pink-400 shadow-[inset_0_2px_4px_rgba(0,0,0,0.2)]', label: '★', text: 'text-red-950' };
      default: return { color: 'bg-[#0a4d0f] shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)]', label: '', text: 'text-white/10' };
    }
  };

  if (gameState.gameMode === 'MENU') {
    return (
      <div className="flex flex-col h-screen max-w-md mx-auto relative overflow-hidden bg-white p-8 items-center justify-center">
        <div className="w-full flex flex-col items-center space-y-12 animate-in fade-in zoom-in-95 duration-700">
           <div className="flex flex-col items-center">
             <img 
               src={ELIKIA_LOGO_B64} 
               alt="Elikia Logo" 
               width="100"
               height="100"
               className="mb-2 object-contain"
             />
             <div className="h-1 w-12 bg-red-600 rounded-full mb-8"></div>
             <p className="text-gray-400 text-[10px] font-black uppercase tracking-[0.4em]">Scrabble Lingala</p>
           </div>

           <div className="w-full space-y-4">
              <button 
                onClick={() => initGame('PVE')}
                className="w-full bg-black hover:bg-zinc-800 text-white font-black py-5 px-6 rounded-[24px] shadow-2xl transform active:scale-[0.98] transition-all flex items-center justify-between group overflow-hidden relative"
              >
                <div className="flex items-center gap-4 relative z-10">
                  <div className="p-2.5 bg-white/10 rounded-xl"><Cpu size={24} /></div>
                  <span className="uppercase text-sm tracking-[0.2em]">Lisano na Roboti</span>
                </div>
                <ArrowRight size={20} className="relative z-10 opacity-40 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-300" />
                <div className="absolute top-0 right-0 bottom-0 w-1 bg-red-600 opacity-0 group-hover:opacity-100 transition-all"></div>
              </button>
              
              <button 
                onClick={() => initGame('PVP')}
                className="w-full bg-white hover:bg-zinc-50 text-black font-black py-5 px-6 rounded-[24px] shadow-sm border border-zinc-100 transform active:scale-[0.98] transition-all flex items-center justify-between group overflow-hidden relative"
              >
                <div className="flex items-center gap-4 relative z-10">
                  <div className="p-2.5 bg-zinc-50 rounded-xl"><Users size={24} /></div>
                  <span className="uppercase text-sm tracking-[0.2em]">Lisano na baninga</span>
                </div>
                <ArrowRight size={20} className="relative z-10 opacity-20 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-300" />
                <div className="absolute top-0 left-0 bottom-0 w-1 bg-zinc-200 opacity-0 group-hover:opacity-100 transition-all"></div>
              </button>
           </div>

           <div className="flex items-center justify-center gap-3 opacity-20 pt-10">
              <span className="w-8 h-px bg-black"></span>
              <p className="text-[10px] text-black uppercase font-black tracking-widest">Elikia Lab</p>
              <span className="w-8 h-px bg-black"></span>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto relative overflow-hidden bg-zinc-100">
      {/* Header */}
      <header className="bg-white border-b border-zinc-200 text-black p-4 flex items-center justify-between shadow-sm z-10">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setGameState(p => ({...p, gameMode: 'MENU'}))} 
            className="p-2 hover:bg-zinc-50 rounded-xl transition-colors border border-zinc-200"
          >
            <RefreshCcw size={18} className="text-zinc-400" />
          </button>
          <div className="flex flex-col">
            <h1 className="font-black text-xs uppercase tracking-widest leading-none">LINGALA</h1>
            <span className="text-[10px] text-red-600 font-black uppercase tracking-tighter">Scrabble</span>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button onClick={() => setShowRules(true)} className="p-2 hover:bg-zinc-50 rounded-xl transition-all text-zinc-400"><HelpCircle size={20} /></button>
          <button onClick={() => setShowDictionary(true)} className="p-2 hover:bg-zinc-50 rounded-xl transition-all text-zinc-400"><Book size={20} /></button>
          <button onClick={() => setShowHistory(true)} className="p-2 hover:bg-zinc-50 rounded-xl transition-all text-zinc-400"><History size={20} /></button>
        </div>
      </header>

      {/* Players Bar */}
      <div className="bg-white/90 backdrop-blur-md px-6 py-4 flex justify-between items-center border-b border-zinc-200">
        {gameState.players.map((p, i) => (
          <div key={p.id} className={`flex items-center gap-3 transition-all duration-500 ${gameState.currentPlayerIndex === i ? 'scale-105' : 'opacity-30'}`}>
            <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shadow-sm border ${gameState.currentPlayerIndex === i ? 'bg-black text-white border-black' : 'bg-white text-zinc-400 border-zinc-200'}`}>
              {p.isAI ? <Cpu size={18} /> : <User size={18} />}
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-black text-zinc-500 uppercase tracking-tighter">{p.name}</span>
              <span className={`text-sm font-black leading-none ${gameState.currentPlayerIndex === i ? 'text-black' : 'text-zinc-500'}`}>{p.score}</span>
            </div>
          </div>
        ))}
        <div className="h-8 w-px bg-zinc-200 mx-2" />
        <div className="flex flex-col items-end">
          <span className="text-[9px] text-zinc-400 font-bold uppercase">SAC</span>
          <span className="text-xs font-black text-zinc-900">{gameState.bag.length}</span>
        </div>
      </div>

      {/* Main Board - Premium Wood & Felt Aesthetic */}
      <main className="flex-1 overflow-auto p-2 flex items-start justify-center bg-[#f0f0f0]">
        <div 
          className="relative grid gap-[1px] bg-[#0d3b10] p-[6px] shadow-[0_20px_50px_rgba(0,0,0,0.3)] rounded-md touch-none border-[12px] border-[#3e2723] ring-1 ring-[#5d4037] before:absolute before:inset-0 before:border-[2px] before:border-[#2b1b18] before:rounded-sm"
          style={{ 
            width: '100%', maxWidth: '448px', aspectRatio: '1/1',
            gridTemplateColumns: `repeat(${BOARD_SIZE}, 1fr)` 
          }}
        >
          {gameState.board.map((row, y) => 
            row.map((sq, x) => {
              const ui = getMultiplierUI(sq.multiplier);
              return (
                <div
                  key={`${x}-${y}`}
                  onClick={() => sq.tile ? handleRemoveTile(x, y) : handleSquareClick(x, y)}
                  className={`
                    aspect-square flex items-center justify-center text-[6px] font-black uppercase relative transition-all
                    ${ui.color} ${!sq.tile && 'hover:brightness-110 active:scale-95'}
                  `}
                >
                  {!sq.tile && <span className={`${ui.text} leading-none text-center transform scale-75 font-black uppercase drop-shadow-md`}>{ui.label}</span>}
                  {sq.tile && (
                    <div className={`
                      w-full h-full flex flex-col items-center justify-center rounded-[2px] shadow-[0_2px_4px_rgba(0,0,0,0.4)] transition-all transform animate-in zoom-in-95
                      ${gameState.currentTurnTiles.some(t => t.x === x && t.y === y) 
                        ? 'bg-zinc-50 ring-2 ring-red-600 text-black z-10 scale-105 shadow-xl' 
                        : 'bg-[#fcf3e3] text-[#422c1d] border-b-[2.5px] border-r-[2.5px] border-[#d4c3a3]'}
                    `}>
                      <span className={`font-black leading-none ${sq.tile.letter.length > 1 ? 'text-[8px]' : 'text-[12px]'}`}>{sq.tile.letter}</span>
                      <span className="text-[5px] absolute bottom-0.5 right-0.5 font-black opacity-50">{sq.tile.points}</span>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </main>

      {/* Status Msg */}
      <div className="bg-white px-4 py-3 text-center text-[11px] text-zinc-400 font-black tracking-[0.2em] h-10 flex items-center justify-center border-t border-zinc-200 uppercase">
        {gameState.message}
      </div>

      {/* Rack Area */}
      <div className="bg-white px-4 py-8 pb-12 flex flex-col gap-6 shadow-[0_-15px_50px_rgba(0,0,0,0.08)] rounded-t-[40px] border-t border-zinc-100 z-20">
        <div className="flex justify-between items-center gap-3">
          <button 
            disabled={currentPlayer?.isAI}
            onClick={handleRecall}
            className={`w-14 h-14 flex items-center justify-center bg-zinc-50 text-zinc-400 rounded-3xl active:scale-90 transition-all border border-zinc-100 ${currentPlayer?.isAI ? 'opacity-10' : 'hover:bg-zinc-100 hover:text-black shadow-sm'}`}
          >
            <RotateCw size={24} />
          </button>

          <div className="flex-1 flex justify-center items-center gap-1.5 overflow-x-auto no-scrollbar py-2 px-1">
            {currentPlayer?.rack.map((tile, index) => (
              <button
                key={tile.id}
                disabled={currentPlayer?.isAI}
                onClick={() => handleRackClick(index)}
                className={`
                  w-14 h-18 flex flex-col items-center justify-center rounded-2xl shadow-[0_5px_15px_rgba(0,0,0,0.12)] border-b-[5px] transition-all relative transform
                  ${selectedRackIndex === index 
                    ? 'bg-black border-[#222] text-white -translate-y-4 shadow-2xl scale-110' 
                    : 'bg-[#fcf3e3] border-[#d4c3a3] text-[#422c1d] hover:brightness-105 active:scale-95 shadow-md'}
                `}
              >
                <span className={`font-black leading-none ${tile.letter.length > 1 ? 'text-sm' : 'text-2xl'}`}>{tile.letter}</span>
                <span className={`text-[9px] absolute bottom-2 right-2 font-black ${selectedRackIndex === index ? 'opacity-40' : 'opacity-40'}`}>{tile.points}</span>
              </button>
            ))}
          </div>

          <button 
            disabled={currentPlayer?.isAI}
            onClick={validateAndSubmit}
            className={`w-16 h-16 flex items-center justify-center bg-red-600 text-white rounded-[32px] shadow-2xl shadow-red-200 active:scale-90 transition-all ${currentPlayer?.isAI ? 'opacity-10' : 'hover:bg-red-700'}`}
          >
            <PlayCircle size={38} />
          </button>
        </div>
        
        <div className="flex items-center justify-center gap-4 opacity-10">
           <div className="h-px w-10 bg-black"></div>
           <p className="text-[9px] text-black uppercase font-black tracking-[0.3em]">Elikia Lab</p>
           <div className="h-px w-10 bg-black"></div>
        </div>
      </div>

      {/* Modals */}
      {showRules && (
        <div className="absolute inset-0 bg-white/98 backdrop-blur-2xl z-[100] p-8 flex flex-col text-black animate-in fade-in slide-in-from-bottom duration-500">
          <div className="flex justify-between items-center mb-12">
            <div className="flex flex-col">
              <h2 className="text-3xl font-black uppercase tracking-tighter">Mibeko</h2>
              <span className="text-[11px] text-red-600 font-black uppercase tracking-widest">Rules</span>
            </div>
            <button onClick={() => setShowRules(false)} className="p-3 bg-zinc-50 rounded-2xl hover:bg-zinc-100 transition-colors shadow-sm"><X size={24} /></button>
          </div>
          <div className="flex-1 overflow-y-auto space-y-8 pr-2 no-scrollbar">
            <section className="space-y-4">
              <h3 className="font-black text-zinc-400 text-xs uppercase tracking-widest border-b border-zinc-100 pb-2">Bonuses ya Board</h3>
              <div className="grid grid-cols-1 gap-3">
                {[
                  { label: 'TW', desc: 'Triple Word Score', color: 'bg-red-600' },
                  { label: 'DW', desc: 'Double Word Score', color: 'bg-pink-300', text: 'text-red-900' },
                  { label: 'TL', desc: 'Triple Letter Score', color: 'bg-blue-600' },
                  { label: 'DL', desc: 'Double Letter Score', color: 'bg-sky-200', text: 'text-blue-900' },
                  { label: '★', desc: 'Start (Double Word)', color: 'bg-pink-300', text: 'text-red-900' }
                ].map(b => (
                  <div key={b.label} className="flex items-center gap-4 p-5 bg-white rounded-3xl border border-zinc-100 shadow-sm">
                    <div className={`w-12 h-12 flex items-center justify-center rounded-2xl font-black text-sm shadow-inner ${b.color} ${b.text || 'text-white'}`}>{b.label}</div>
                    <span className="text-sm font-black text-zinc-600 uppercase tracking-tight">{b.desc}</span>
                  </div>
                ))}
              </div>
            </section>
            <section className="p-8 bg-black text-white rounded-[40px] space-y-4 shadow-2xl relative overflow-hidden">
              <h3 className="font-black text-xs uppercase tracking-[0.3em] opacity-50 relative z-10">Bingo Bonus</h3>
              <p className="text-lg font-black leading-tight relative z-10">
                Soki osaleli tuiles 7 nyonso na mbala moko, ozwi bonus ya impactful +50 points!
              </p>
            </section>
          </div>
        </div>
      )}

      {showDictionary && (
        <div className="absolute inset-0 bg-white/98 backdrop-blur-2xl z-[60] flex flex-col animate-in fade-in duration-500">
          <div className="p-8 text-black flex justify-between items-center border-b border-zinc-100">
            <h2 className="text-2xl font-black uppercase flex items-center gap-4 tracking-tighter">
              <Book className="text-red-600" /> Diksionɛrɛ
            </h2>
            <button onClick={() => setShowDictionary(false)} className="p-3 bg-zinc-50 rounded-2xl hover:bg-zinc-100 transition-colors"><X size={24} /></button>
          </div>
          <div className="p-6">
            <div className="relative group">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-300 group-focus-within:text-black transition-all" size={20} />
              <input 
                type="text" 
                placeholder="Luka liloba..." 
                className="w-full bg-zinc-50 border border-zinc-100 rounded-[28px] py-5 pl-14 pr-8 outline-none text-black font-black placeholder:text-zinc-300 focus:bg-white focus:border-black transition-all shadow-sm"
                value={searchQuery} 
                onChange={(e) => setSearchQuery(e.target.value)} 
                autoFocus 
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto px-6 pb-16 no-scrollbar">
            <div className="grid grid-cols-2 gap-3">
              {filteredWords.map((word, idx) => (
                <div key={idx} className="bg-white p-5 rounded-3xl border border-zinc-100 text-black font-black text-center text-sm shadow-sm hover:border-black transition-all group active:scale-95">
                  {word}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {showHistory && (
        <div className="absolute inset-0 bg-black/10 backdrop-blur-md z-[80] flex flex-col justify-end animate-in fade-in duration-500">
          <div className="bg-white rounded-t-[56px] h-3/4 flex flex-col shadow-2xl overflow-hidden animate-in slide-in-from-bottom duration-700 border-t border-zinc-100">
            <div className="p-10 flex justify-between items-center">
              <div className="flex flex-col">
                <h2 className="text-2xl font-black text-black uppercase tracking-tighter flex items-center gap-4">
                  <History className="text-red-600" /> Masolo ya Lisano
                </h2>
                <span className="text-[11px] text-zinc-400 font-black uppercase tracking-widest">History</span>
              </div>
              <button onClick={() => setShowHistory(false)} className="p-4 bg-zinc-50 rounded-3xl hover:bg-zinc-100 transition-all active:scale-90"><ChevronDown size={28} /></button>
            </div>
            <div className="flex-1 overflow-y-auto px-8 pb-12 space-y-4 no-scrollbar">
              {gameState.history.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-zinc-200 space-y-6">
                  <div className="p-10 bg-zinc-50 rounded-full shadow-inner"><History size={64} /></div>
                  <p className="font-black uppercase text-xs tracking-[0.4em]">Naino te</p>
                </div>
              ) : (
                gameState.history.map((h, idx) => (
                  <div key={idx} className="flex items-center justify-between bg-zinc-50 p-7 rounded-[40px] border border-zinc-100 group hover:bg-white hover:shadow-2xl hover:scale-[1.03] transition-all duration-300">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-zinc-400 font-black uppercase tracking-widest mb-1">{h.playerName}</span>
                      <span className="font-black text-black text-2xl tracking-tighter uppercase">{h.word}</span>
                    </div>
                    <div className="flex flex-col items-end">
                      <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-black text-red-600">+{h.points}</span>
                        <span className="text-[9px] text-zinc-400 font-black uppercase tracking-widest">Pts</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
