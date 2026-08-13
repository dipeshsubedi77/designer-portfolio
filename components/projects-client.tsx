'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Design } from '@/lib/db'

export function ProjectsClient({ designs }: { designs: Design[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All')

  const categories = useMemo(() => {
    const cats = new Set(designs.map(d => d.category))
    return ['All', ...Array.from(cats)]
  }, [designs])

  const filteredDesigns = useMemo(() => {
    if (selectedCategory === 'All') return designs
    return designs.filter(d => d.category === selectedCategory)
  }, [designs, selectedCategory])

  return (
    <>
      <div className="category-filter" style={{
        display: 'flex',
        gap: '1.5rem',
        marginBottom: '3rem',
        flexWrap: 'wrap',
      }}>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={{
              background: 'none',
              border: 'none',
              padding: 0,
              margin: 0,
              font: 'inherit',
              cursor: 'pointer',
              color: selectedCategory === cat ? 'inherit' : 'var(--muted, #666)',
              textDecoration: selectedCategory === cat ? 'underline' : 'none',
              textUnderlineOffset: '6px',
              fontWeight: selectedCategory === cat ? '500' : 'normal',
              transition: 'color 0.2s ease',
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="project-grid">
        {filteredDesigns.length > 0 ? (
          filteredDesigns.map((project, index) => (
            <Link
              key={project.id}
              href={`/projects/${project.slug}`}
              className={`project-card project-${index + 1}`}
            >
              <div className="project-image">
                <img
                  src={project.imageUrl}
                  alt={`${project.title} project artwork`}
                />
                <span className="project-index">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="project-arrow">
                  <ArrowUpRight size={20} />
                </span>
              </div>
              <div className="project-meta">
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.category}</p>
                </div>
                <span>{project.year}</span>
              </div>
            </Link>
          ))
        ) : (
          <div className="project-empty">
            <p>No projects found in this category.</p>
          </div>
        )}
      </div>
    </>
  )
}
