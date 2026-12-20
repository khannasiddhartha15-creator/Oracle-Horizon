                  variants={cardVariants}
                  initial="hidden"
                  animate="visible"
                  className={
                    activeCourse.id === 'tarot'
                      ? 'w-full max-w-xl'
                      : 'w-full'
                  }
                >
                  <PlanCard
                    course={activeCourse}
                    plan={plan}
                    language={language}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* UPCOMING COURSES */}
      {upcomingCourses.length > 0 && (
        <div className="mx-auto mt-14 flex max-w-3xl flex-col items-center gap-4 rounded-2xl border border-gold-main/20 bg-gold-main/[0.03] px-6 py-6 text-center sm:flex-row sm:text-left">
          <span
            aria-hidden="true"
            className="grid size-11 shrink-0 place-items-center rounded-full border border-gold-main/30 bg-gold-main/10 text-gold-main"
          >
            <Bell size={18} />
          </span>

          <p className="grow text-sm leading-relaxed text-white/70">
            <span className="font-['Cinzel'] font-bold text-gold-bright">
              {upcomingNames}
            </span>{' '}
            are coming soon. Be the first to know when they open.
          </p>

          <a
            href={`mailto:${CONTACT_EMAIL}?subject=${notifySubject}`}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-gold-main/45 px-5 py-2.5 text-xs font-bold tracking-widest text-gold-bright uppercase transition-colors hover:bg-gold-main/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-main"
          >
            Notify Me
            <ArrowUpRight aria-hidden="true" size={14} />
          </a>
        </div>
      )}
    </section>
  );
};

export default Courses;
