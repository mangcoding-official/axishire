// Register GSAP plugins once; import gsap from here everywhere.
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { CustomEase } from 'gsap/CustomEase'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase, useGSAP)

// Easings taken from the Figma Motion tracks.
CustomEase.create('axis', '0.16,1,0.3,1') // every entrance in the video
CustomEase.create('axisInOut', '0.65,0,0.35,1') // page scroll between sections

export const reduceMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export { gsap, ScrollTrigger, SplitText, useGSAP }
