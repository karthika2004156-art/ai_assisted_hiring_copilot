import EmptyState from '../common/EmptyState';

const DataTable = ({ columns, data, emptyTitle, emptyDescription, onRowClick }) => {
  if (!data || data.length === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />;
  }

  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-white/10 text-left text-sm">
          <thead className="bg-[#242424]/95">
            <tr>
              {columns.map((col) => (
                <th key={col.key} className="px-5 py-3.5 text-[11px] font-bold uppercase tracking-wider text-[#FFB347]">
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 bg-[#181818]/70">
            {data.map((row, idx) => (
              <tr
                key={row._id || row.id || idx}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
                className={`transition-colors duration-150 ${
                  onRowClick ? 'cursor-pointer hover:bg-[#FF5A00]/10' : 'hover:bg-[#242424]/70'
                }`}
              >
                {columns.map((col) => (
                  <td key={col.key} className="px-5 py-4 text-neutral-200">
                    {col.render ? col.render(row) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataTable;
