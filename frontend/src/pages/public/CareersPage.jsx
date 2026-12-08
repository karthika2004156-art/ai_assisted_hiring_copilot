import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Briefcase, Clock, ArrowRight } from 'lucide-react';
import { vacancyAPI } from '../../services/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';
import ErrorAlert from '../../components/common/ErrorAlert';

const CareersPage = () => {
  const [vacancies, setVacancies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('');

  useEffect(() => {
    setLoading(true);
    vacancyAPI
      .list()
      .then((res) => {
        const all = res.data?.data || [];
        setVacancies(all.filter((v) => v.status === 'Published'));
      })
      .catch((err) => setError(err.response?.data?.message || 'Failed to load open vacancies.'))
      .finally(() => setLoading(false));
  }, []);

  const departments = [...new Set(vacancies.map((v) => v.department).filter(Boolean))];
  const filtered = vacancies.filter((v) => {
    const matchesSearch =
      !search ||
      v.title.toLowerCase().includes(search.toLowerCase()) ||
      (v.requiredSkills || []).some((s) => s.toLowerCase().includes(search.toLowerCase()));
    const matchesDept = !department || v.department === department;
    return matchesSearch && matchesDept;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 rounded-2xl bg-[#102B46] px-6 py-10 text-white sm:px-10">
        <h1 className="text-3xl font-extrabold">Careers at Surge Global</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-300">
          Browse approved and published opportunities. Submit your PDF or DOCX CV directly for transparent review.
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="relative sm:col-span-2">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by job title or skill (e.g., React, Python, Cloud)..."
              className="w-full rounded-lg border border-white/20 bg-white px-10 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none"
            />
          </div>
          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="rounded-lg border border-white/20 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none"
          >
            <option value="">All Departments</option>
            {departments.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
      </div>

      <ErrorAlert message={error} />

      {loading ? (
        <LoadingSpinner label="Loading open roles..." />
      ) : filtered.length === 0 ? (
        <EmptyState
          title="No published vacancies match your filter"
          description="Try clearing your search filter or check back soon for newly published positions."
        />
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((job) => (
            <div key={job._id} className="card flex flex-col justify-between p-6 transition hover:shadow-md">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-[#2563EB]">
                    {job.department}
                  </span>
                  <span className="text-xs font-medium text-[#16A078]">{job.employmentType || 'Full-Time'}</span>
                </div>
                <h2 className="mt-3 text-lg font-bold text-[#102B46]">{job.title}</h2>
                <p className="mt-2 line-clamp-2 text-sm text-slate-600">{job.description || job.responsibilities}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {(job.requiredSkills || []).slice(0, 4).map((skill) => (
                    <span key={skill} className="rounded-md bg-[#F4F6F9] px-2 py-1 text-xs font-medium text-slate-700">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4">
                <div className="mb-4 flex flex-wrap items-center gap-4 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" /> {job.location || 'Colombo / Hybrid'}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" /> {job.experienceYears || 0}+ yrs
                  </span>
                  <span className="flex items-center gap-1">
                    <Briefcase className="h-3.5 w-3.5" /> {job.salaryRange || 'Competitive'}
                  </span>
                </div>
                <div className="flex gap-2">
                  <Link to={`/careers/${job._id}`} className="btn-secondary flex-1">
                    Details
                  </Link>
                  <Link to={`/apply/${job._id}`} className="btn-primary flex-1">
                    Apply <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CareersPage;
