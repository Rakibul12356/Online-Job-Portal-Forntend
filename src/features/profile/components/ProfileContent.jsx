import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bookmark,
  Calendar,
  Camera,
  Download,
  Edit,
  FileText,
  Code,
  Globe,
  GraduationCap,
  LayoutDashboard,
  Link2,
  Mail,
  MapPin,
  Phone,
  Upload,
  User,
  Briefcase,
} from 'lucide-react';
import { ROUTES } from '@/constants';
import { seekerService } from '@/services';
import { sanitizeMediaUrl } from '@/config/env';
import { useToast } from '@/context';
import { formatDate } from '@/utils';



export function ProfileContent({ user, profile }) {
  const toast = useToast();
  const displayName = profile.name || user?.name || 'Job Seeker';
  const displayEmail = profile.email || user?.email || '';
  
  const resumeInputRef = useRef(null);
  const avatarInputRef = useRef(null);
  const [avatarLoading, setAvatarLoading] = useState(false);
  const [resumeLoading, setResumeLoading] = useState(false);

  const formattedLocation = profile.location
    ? [profile.location.city, profile.location.state, profile.location.country]
        .filter(Boolean)
        .join(', ')
    : 'No location set';

  const handleResumeUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setResumeLoading(true);
    try {
      const response = await seekerService.uploadResume(file);
      if (response.success) {
        toast.success('Resume uploaded successfully!');
        setTimeout(() => window.location.reload(), 1000);
      }
    } catch (err) {
      toast.error(err.message || 'Failed to upload resume');
    } finally {
      setResumeLoading(false);
    }
  };

  const handleAvatarUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAvatarLoading(true);
    try {
      const response = await seekerService.uploadAvatar(file);
      if (response.success) {
        toast.success('Avatar uploaded successfully!');
        setTimeout(() => window.location.reload(), 1000);
      }
    } catch (err) {
      toast.error(err.message || 'Failed to upload avatar');
    } finally {
      setAvatarLoading(false);
    }
  };

  return (
    <>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-8 shadow-sm">
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-center">
          <div className="relative shrink-0">
            <input
              ref={avatarInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleAvatarUpload}
              disabled={avatarLoading}
            />
            <div className="flex h-32 w-32 items-center justify-center overflow-hidden rounded-full bg-gray-100 border border-gray-200">
              {profile.avatarUrl ? (
                <img
                  src={sanitizeMediaUrl(profile.avatarUrl)}
                  alt={displayName}
                  className="h-full w-full object-cover"
                />
              ) : (
                <User className="h-16 w-16 text-slate-900" />
              )}
            </div>
            <button
              type="button"
              onClick={() => avatarInputRef.current?.click()}
              disabled={avatarLoading}
              className="absolute bottom-0 right-0 flex h-10 w-10 items-center justify-center rounded-full border-4 border-white bg-slate-900 transition-transform hover:scale-105 cursor-pointer disabled:opacity-50"
              title="Upload new avatar"
            >
              {avatarLoading ? (
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              ) : (
                <Camera className="h-5 w-5 text-white" />
              )}
            </button>
          </div>

          <div className="flex-1">
            <div className="mb-3 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div>
                <h1 className="mb-2 text-3xl font-bold">{displayName}</h1>
                <p className="mb-2 text-lg text-gray-500">{profile.title || 'Professional Title'}</p>
                <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {formattedLocation}
                  </span>
                </div>
              </div>
              <Link
                to={ROUTES.EDIT_PROFILE}
                className="flex items-center rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
              >
                <Edit className="mr-2 h-4 w-4" />
                Edit Profile
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-4 border-t border-gray-200 pt-4">
              <div>
                <p className="text-2xl font-bold text-slate-900">
                  {profile.experience?.length || 0}
                </p>
                <p className="text-sm text-gray-500">Experience Entries</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">
                  {profile.education?.length || 0}
                </p>
                <p className="text-sm text-gray-500">Education Entries</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">
                  {profile.skills?.length || 0}
                </p>
                <p className="text-sm text-gray-500">Skills</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-xl font-semibold">About</h2>
            <p className="leading-relaxed text-gray-900 whitespace-pre-line">
              {profile.bio || 'Write something about yourself...'}
            </p>
          </div>

          <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-xl font-semibold">Contact Information</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                { icon: Mail, label: 'Email', value: displayEmail },
                { icon: Phone, label: 'Phone', value: profile.phone || 'No phone set' },
                { icon: MapPin, label: 'Location', value: formattedLocation },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-100">
                    <Icon className="h-5 w-5 text-slate-900" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">{label}</p>
                    <p className="font-medium">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-xl font-semibold">Skills</h2>
            {(!profile.skills || profile.skills.length === 0) ? (
              <p className="text-sm text-gray-500">No skills added yet.</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {profile.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-900"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-xl font-semibold">Work Experience</h2>
            {(!profile.experience || profile.experience.length === 0) ? (
              <p className="text-sm text-gray-500">No work experience added yet.</p>
            ) : (
              <div className="space-y-6">
                {profile.experience.map((item) => (
                  <div
                    key={item.id}
                    className="relative border-l-2 border-gray-200 pb-6 pl-8 last:pb-0"
                  >
                    <div
                      className={`absolute -left-2 top-0 h-4 w-4 rounded-full border-2 border-white ${
                        item.current ? 'bg-slate-900' : 'bg-gray-200'
                      }`}
                    />
                    <h3 className="mb-1 font-semibold">{item.title}</h3>
                    <p className="mb-2 text-sm text-gray-500">
                      {item.company} {item.location ? `• ${item.location}` : ''}
                    </p>
                    <p className="mb-3 text-xs text-gray-500">
                      {item.startDate} to {item.current ? 'Present' : item.endDate || 'N/A'}
                    </p>
                    {item.description && (
                      <p className="text-sm text-gray-900 whitespace-pre-line">{item.description}</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-xl font-semibold">Education</h2>
            {(!profile.education || profile.education.length === 0) ? (
              <p className="text-sm text-gray-500">No education entries added yet.</p>
            ) : (
              <div className="space-y-6">
                {profile.education.map((edu) => (
                  <div key={edu.id} className="flex gap-4 border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gray-100">
                      <GraduationCap className="h-6 w-6 text-slate-900" />
                    </div>
                    <div>
                      <h3 className="mb-1 font-semibold">
                        {edu.degree} {edu.fieldOfStudy ? `in ${edu.fieldOfStudy}` : ''}
                      </h3>
                      <p className="mb-1 text-sm text-gray-500">{edu.school}</p>
                      <p className="text-xs text-gray-500">
                        {edu.startDate} to {edu.endDate || 'N/A'}
                      </p>
                      {edu.description && (
                        <p className="mt-2 text-sm text-gray-600 whitespace-pre-line">{edu.description}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <h3 className="mb-4 text-lg font-semibold">Resume</h3>
            <div className="space-y-4">
              <input
                ref={resumeInputRef}
                type="file"
                accept=".pdf"
                className="hidden"
                onChange={handleResumeUpload}
                disabled={resumeLoading}
              />
              {profile.resume?.url ? (
                <div className="rounded-lg bg-gray-100 p-4">
                  <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white">
                      <FileText className="h-6 w-6 text-slate-900" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">
                        {profile.resume.filename || 'resume.pdf'}
                      </p>
                      <p className="text-xs text-gray-500">
                        Uploaded {profile.resume.uploadedAt ? formatDate(profile.resume.uploadedAt) : 'N/A'}
                      </p>
                    </div>
                  </div>
                  <a
                    href={sanitizeMediaUrl(profile.resume.url)}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-9 w-full items-center justify-center rounded-lg border border-gray-300 bg-white text-xs font-medium transition-colors hover:bg-gray-50 text-slate-900"
                  >
                    <Download className="mr-2 h-3 w-3" />
                    Download Resume
                  </a>
                </div>
              ) : (
                <div className="rounded-lg bg-amber-50 border border-amber-100 p-4 text-center">
                  <p className="text-xs text-amber-700">No default resume uploaded yet.</p>
                </div>
              )}
              
              <button
                type="button"
                onClick={() => resumeInputRef.current?.click()}
                disabled={resumeLoading}
                className="flex w-full items-center justify-center rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium transition-colors hover:bg-gray-50 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {resumeLoading ? (
                  <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-slate-900 border-t-transparent" />
                ) : (
                  <Upload className="mr-2 h-4 w-4" />
                )}
                {resumeLoading ? 'Uploading...' : profile.resume?.url ? 'Update Resume' : 'Upload Resume'}
              </button>
            </div>
          </div>

          <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <h3 className="mb-4 text-lg font-semibold">Social Profiles</h3>
            <div className="space-y-2">
              {[
                { icon: Link2, label: 'LinkedIn', url: profile.social?.linkedin },
                { icon: Code, label: 'GitHub', url: profile.social?.github },
                { icon: Globe, label: 'Portfolio', url: profile.social?.portfolio },
              ].map(({ icon: Icon, label, url }) => (
                <a
                  key={label}
                  href={url || '#'}
                  target={url ? '_blank' : '_self'}
                  rel="noreferrer"
                  className={`flex items-center gap-3 rounded-md p-2 transition-colors hover:bg-gray-100 ${
                    !url ? 'opacity-40 cursor-default pointer-events-none' : ''
                  }`}
                >
                  <Icon className="h-5 w-5 text-gray-500" />
                  <span className="text-sm font-medium">{label}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <h3 className="mb-4 text-lg font-semibold">Quick Actions</h3>
            <div className="space-y-2">
              <Link
                to={ROUTES.DASHBOARD}
                className="flex w-full items-center justify-start rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium transition-colors hover:bg-gray-50"
              >
                <LayoutDashboard className="mr-2 h-4 w-4" />
                View Dashboard
              </Link>
              <Link
                to={ROUTES.APPLICATIONS}
                className="flex w-full items-center justify-start rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium transition-colors hover:bg-gray-50"
              >
                <FileText className="mr-2 h-4 w-4" />
                My Applications
              </Link>
              <Link
                to={ROUTES.SAVED_JOBS}
                className="flex w-full items-center justify-start rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium transition-colors hover:bg-gray-50"
              >
                <Bookmark className="mr-2 h-4 w-4" />
                Saved Jobs
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ProfileContent;

