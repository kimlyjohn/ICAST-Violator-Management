interface ResultsFooterProps {
  count: number;
}

const ResultsFooter = ({ count }: ResultsFooterProps) => {
  return (
    <div className="p-4 border-t bg-color5 rounded-b-lg">
      <p className="text-sm text-gray-500">Showing {count} results</p>
    </div>
  );
};

export default ResultsFooter;
