import { ITokenList } from "../../types/tokenList/tokenList";
import { NoData } from "../NoData/NoData";

interface TokenListProps {
  tokenList: ITokenList[];
}

const truncateText = (text: string, maxLength: number = 15) => {
  return text?.length > maxLength ? `${text.substring(0, maxLength)}...` : text;
};

export const TokenListTable: React.FC<TokenListProps> = ({ tokenList }) => {
  return (
    <div className="w-full h-full px-[30px] shadow-md overflow-x-auto min-w-[1000px] overflow-y-auto flex flex-1 flex-col py-[20px]">
      <div className="grid grid-cols-3 md:grid-cols-8 lg:grid-cols-10 gap-4">
        {tokenList && tokenList.map((token) => (
          <div
            key={token.mint}
            className="bg-secondary_dark_500 rounded-lg p-4 border border-secondary_dark_600 hover:border-color_pink transition-all duration-300 cursor-pointer"
          >
            <div className="flex flex-col items-center gap-2">
              {/* <img
                src={token.tokenImage}
                alt={token.tokenName}
                className="w-10 h-10 rounded-full object-cover"
              /> */}
              <h3 className="font-medium text-sm text-center line-clamp-1">
                {truncateText(token.tokenName)}
              </h3>
              <span className="text-xs text-gray-400">{token.tokenSymbol}</span>
            </div>
          </div>
        ))}
      </div>
      {tokenList?.length === 0 && <NoData />}
    </div>
  );
};
