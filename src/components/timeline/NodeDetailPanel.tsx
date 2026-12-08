'use client';

import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import type { GlobalTimelineNode } from '@/types';
import { getTrackById } from '@/lib/tracks';
import { gradeLabel } from '@/lib/theme';
import { STATIC_DATA_NOTE } from '@/lib/site';

interface NodeDetailPanelProps {
  node: GlobalTimelineNode;
  onClose: () => void;
}

/**
 * Detail layer over the timeline, built on the native <dialog> so Esc, focus
 * containment and the backdrop come from the platform. The caller returns
 * focus to the row that opened it.
 */
export function NodeDetailPanel({ node, onClose }: NodeDetailPanelProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="d3-dialog"
      aria-labelledby="node-detail-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <div className="d3-dialog__head">
        <div>
          <p className="d3-kicker">时间节点 · {gradeLabel(node.grade)}</p>
          <h2 id="node-detail-title" className="d3-dialog__title">
            {node.event}
          </h2>
        </div>
        <button type="button" className="d3-dialog__close" onClick={onClose} aria-label="关闭详情">
          <X size={16} aria-hidden="true" />
        </button>
      </div>

      <div className="d3-dialog__body">
        <dl className="d3-spec-list ed-defs">
          <div>
            <dt>时间</dt>
            <dd className="d3-mono">
              {gradeLabel(node.grade)} · {node.month} 月
            </dd>
          </div>
          {node.deadline ? (
            <div>
              <dt>标注截止</dt>
              <dd>
                <span className="ed-flag">截止 {node.deadline}</span>
              </dd>
            </div>
          ) : null}
          <div>
            <dt>要做什么</dt>
            <dd>{node.action}</dd>
          </div>
          <div>
            <dt>关联赛道</dt>
            <dd className="ed-defs__chips">
              {node.tracks.map((trackId) => (
                <span key={trackId} className="d3-chip">
                  {getTrackById(trackId)?.name ?? trackId}
                </span>
              ))}
            </dd>
          </div>
        </dl>

        <p className="d3-small ed-drawer__note">
          {STATIC_DATA_NOTE}
          {node.deadline ? ' 截止日期为题库中的静态标注，请以官方公告为准。' : ''}
        </p>
      </div>

      <div className="d3-dialog__foot">
        <button type="button" className="d3-btn d3-btn--outline" onClick={onClose}>
          关闭详情
        </button>
      </div>
    </dialog>
  );
}
